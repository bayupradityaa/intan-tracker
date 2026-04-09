import { fetchSchedules, fetchTheaterShow, fetchEvent } from '../services/api';

const TARGET_MEMBER = 'Nur Intan';
const THEATER_RANGE_START_CODE = 'OSH2-2891';
let lastHistorySnapshot = null;
const MANUAL_INTAN_SHOW_CODES = new Set([
  // KIRA KIRA GIRLS with hidden/random member list; confirmed Intan participated
  'OSH2-3031', // 21 Nov 2025 (WIB)
  'OSH2-3038', // 30 Nov 2025 (WIB)
]);

// Generate list of months from Dec 2024 to current
export const getMonthRange = () => {
  const months = [];
  const start = new Date(2024, 11, 1); // Dec 2024
  const now = new Date();
  const end = new Date(now.getFullYear(), now.getMonth(), 1);

  let current = new Date(start);
  while (current <= end) {
    months.push({ month: current.getMonth() + 1, year: current.getFullYear() });
    current.setMonth(current.getMonth() + 1);
  }
  return months;
};

const isMemberInShow = (show) => {
  if (!show) return false;
  const members = show.jkt48_member || show.members || show.setlist?.members || [];
  if (Array.isArray(members)) {
    return members.some(m => {
      const name = m.name || m.member_name || '';
      const memberId = String(m.member_id || m.id || m.member?.id || '');
      return memberId === '182' || name.toLowerCase().includes('intan') || name === TARGET_MEMBER;
    });
  }
  return false;
};


const mapWithConcurrency = async (items, limit, iterator) => {
  const results = new Array(items.length);
  let index = 0;

  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    let keepRunning = true;

    while (keepRunning) {
      const currentIndex = index;
      index += 1;

      if (currentIndex >= items.length) {
        keepRunning = false;
        continue;
      }

      results[currentIndex] = await iterator(items[currentIndex], currentIndex);
    }
  });

  await Promise.all(workers);
  return results;
};

const parseReferenceCode = (code) => {
  if (typeof code !== 'string')
    return null;

  const match = code.match(/^([A-Z0-9]+)-(\d+)$/);
  if (!match)
    return null;

  return {
    prefix: match[1],
    number: Number.parseInt(match[2], 10),
  };
};

const shouldIgnoreNotFoundError = (error) => error?.status === 404;

export const fetchAllHistory = async (onProgress) => {
  const result = await (async () => {
    const months = getMonthRange();
    const shows = [];
    const events = [];
    const errors = [];

    const scheduleResults = await mapWithConcurrency(
      months,
      6,
      async ({ month, year }) => {
        try {
          const scheduleData = await fetchSchedules(month, year);
          const schedules = Array.isArray(scheduleData)
            ? scheduleData
            : (scheduleData.schedules || scheduleData.data || []);

          return { month, year, schedules };
        } catch (err) {
          errors.push({ month, year, error: err.message });
          return { month, year, schedules: [] };
        }
      }
    );

    const theaterCodes = [];
    const eventCodes = [];

    scheduleResults.forEach(({ month, year, schedules }) => {
      schedules.forEach((item) => {
        const code = item.reference_code || item.code || item.id || '';

        if (typeof code !== 'string')
          return;

        if (code.startsWith('SH') || code.startsWith('OSH')) {
          theaterCodes.push({ code, item, month, year });
        } else if (code.startsWith('OEV')) {
          eventCodes.push({ code, item, month, year });
        }
      });
    });

    const dedupByCode = (items) => {
      const seen = new Set();
      const unique = [];

      items.forEach((entry) => {
        if (seen.has(entry.code))
          return;

        seen.add(entry.code);
        unique.push(entry);
      });

      return unique;
    };

    const parsedStartCode = parseReferenceCode(THEATER_RANGE_START_CODE);
    if (parsedStartCode) {
      const maxByPrefix = theaterCodes.reduce((acc, entry) => {
        const parsed = parseReferenceCode(entry.code);
        if (!parsed || !parsed.prefix.startsWith('OSH'))
          return acc;

        const currentMax = acc.get(parsed.prefix) || parsedStartCode.number;
        acc.set(parsed.prefix, Math.max(currentMax, parsed.number));
        return acc;
      }, new Map());

      if (!maxByPrefix.size) {
        maxByPrefix.set(parsedStartCode.prefix, parsedStartCode.number);
      }

      maxByPrefix.forEach((maxKnownCodeNumber, prefix) => {
        for (let codeNumber = parsedStartCode.number; codeNumber <= maxKnownCodeNumber; codeNumber += 1) {
          theaterCodes.push({
            code: `${prefix}-${codeNumber}`,
            item: {},
            month: null,
            year: null,
          });
        }
      });
    }

    const uniqueTheaterCodes = dedupByCode(theaterCodes);
    const uniqueEventCodes = dedupByCode(eventCodes);

    const totalDetailRequests = uniqueTheaterCodes.length + uniqueEventCodes.length;
    let processedDetails = 0;

    const emitProgress = (month, year) => {
      if (!onProgress)
        return;

      const pct = totalDetailRequests === 0
        ? 100
        : Math.round((processedDetails / totalDetailRequests) * 100);

      onProgress(pct, month, year);
    };

    await mapWithConcurrency(
      uniqueTheaterCodes,
      10,
      async ({ code, item, month, year }) => {
        try {
          const show = await fetchTheaterShow(code);
          if (isMemberInShow(show) || MANUAL_INTAN_SHOW_CODES.has(code)) {
            shows.push({
              ...show,
              _code: code,
              _month: month,
              _year: year,
              _rawDate: item.date || show.date || show.show_date,
            });
          }
        } catch (err) {
          if (!shouldIgnoreNotFoundError(err)) {
            errors.push({ code, error: err.message });
          }
        } finally {
          processedDetails += 1;
          emitProgress(month, year);
        }
      }
    );

    await mapWithConcurrency(
      uniqueEventCodes,
      10,
      async ({ code, item, month, year }) => {
        try {
          const event = await fetchEvent(code);
          if (isMemberInShow(event)) {
            events.push({
              ...event,
              _code: code,
              _month: month,
              _year: year,
              _rawDate: item.date || event.date || event.event_date,
            });
          }
        } catch (err) {
          errors.push({ code, error: err.message });
        } finally {
          processedDetails += 1;
          emitProgress(month, year);
        }
      }
    );

    const result = {
      shows: shows.sort((a, b) => new Date(b._rawDate || 0) - new Date(a._rawDate || 0)),
      events: events.sort((a, b) => new Date(b._rawDate || 0) - new Date(a._rawDate || 0)),
      errors,
    };

    return result;
  })();

  onProgress?.(100, null, null);
  lastHistorySnapshot = result;
  return result;
};

export const getHistorySnapshot = () => lastHistorySnapshot;

export const clearHistoryCache = () => {
  // no-op: cache is disabled for realtime mode
};

export const groupByEvent = (events) => {
  const grouped = {}

  for (const event of events) {
    const name = getEventTitle(event)
    grouped[name] = (grouped[name] || 0) + 1
  }

  return Object.entries(grouped)
    .map(([name, total]) => ({ name, total }))
    .sort((a, b) => b.total - a.total)
}

export const getEventDate = (event) =>
  event?._rawDate || event?.date || event?.event_date || null

export const getEventTitle = (event) =>
  event?.title || event?.event_title || event?.name || 'Unknown Event'

export const getEventLocation = (event) =>
  event?.location || event?.venue || event?.place || event?.event_location || '-'

export const getUniqueEventYears = (events) =>
  Array.from(new Set(events.map((event) => event._year).filter(Boolean))).sort((a, b) => b - a)

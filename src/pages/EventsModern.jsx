import { useEffect, useMemo, useState } from 'react'
import ChartBox from '../components/ChartBox'
import EventCardModern from '../components/EventCardModern'
import { fetchAllHistory, getHistorySnapshot } from '../utils/fetchHistory'
import { getEventDate, getEventTitle, getUniqueEventYears } from '../utils/groupEvent'

export default function EventsModern() {
  const historySnapshot = getHistorySnapshot()
  const [events, setEvents] = useState(() => historySnapshot?.events || [])
  const [loading, setLoading] = useState(() => !historySnapshot)
  const [progress, setProgress] = useState(0)
  const [refreshing, setRefreshing] = useState(false)
  const [search, setSearch] = useState('')
  const [yearValue, setYearValue] = useState('all')

  const loadEvents = async ({ silent = false } = {}) => {
    if (silent) setRefreshing(true)

    try {
      const data = await fetchAllHistory((pct) => setProgress(pct))
      setEvents(data.events)
    } finally {
      setLoading(false)
      if (silent) setRefreshing(false)
    }
  }

  useEffect(() => {
    if (!historySnapshot) {
      loadEvents()
    }
  }, [])
  const yearOptions = useMemo(() => getUniqueEventYears(events), [events])

  const filteredEvents = useMemo(() => {
    return events
      .filter((event) => getEventTitle(event).toLowerCase().includes(search.toLowerCase()))
      .filter((event) => (yearValue === 'all' ? true : String(event._year) === yearValue))
      .sort((a, b) => new Date(getEventDate(b) || 0) - new Date(getEventDate(a) || 0))
  }, [events, search, yearValue])

  if (loading) {
    return (
      <div className="rounded-[30px] border border-white/80 bg-white p-8 text-center shadow-lg shadow-pink-100">
        <div className="mx-auto mb-4 h-14 w-14 rounded-full border-4 border-fuchsia-200 border-t-fuchsia-500 animate-spin" />
        <p className="text-sm font-medium text-fuchsia-600">Loading event history... {progress}%</p>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <ChartBox
        title="Event History"
        subtitle="Semua event Intan."
        action={(
          <button
            type="button"
            onClick={() => loadEvents({ silent: true })}
            disabled={refreshing}
            className="rounded-xl border border-fuchsia-200 bg-fuchsia-50 px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-fuchsia-600 transition-all hover:bg-fuchsia-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {refreshing ? 'Refreshing...' : 'Refresh'}
          </button>
        )}
      >
        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search event"
            className="rounded-xl border border-fuchsia-100 bg-fuchsia-50 px-3.5 py-2.5 text-sm text-gray-700 outline-none transition-all duration-300 focus:border-fuchsia-300 focus:bg-white"
          />
          <select
            value={yearValue}
            onChange={(event) => setYearValue(event.target.value)}
            className="rounded-xl border border-fuchsia-100 bg-white px-3.5 py-2.5 text-sm text-gray-700 outline-none transition-all duration-300 focus:border-fuchsia-300"
          >
            <option value="all">All Year</option>
            {yearOptions.map((year) => (
              <option key={year} value={String(year)}>
                {year}
              </option>
            ))}
          </select>
          <div className="rounded-xl bg-gray-50 px-3.5 py-2.5 text-sm text-gray-500">
            {filteredEvents.length} event ditemukan
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {filteredEvents.map((event) => (
            <EventCardModern key={event._code} event={event} />
          ))}
        </div>
      </ChartBox>
    </div>
  )
}

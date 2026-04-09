import { useEffect, useMemo, useState } from 'react'
import ChartBox from '../components/ChartBox'
import ShowCardModern from '../components/ShowCardModern'
import { fetchAllHistory, getHistorySnapshot } from '../utils/fetchHistory'
import { getSetlistName, getShowDate, getUniqueShowMonths } from '../utils/groupSetlist'

export default function ShowsModern() {
  const historySnapshot = getHistorySnapshot()
  const [shows, setShows] = useState(() => historySnapshot?.shows || [])
  const [loading, setLoading] = useState(() => !historySnapshot)
  const [progress, setProgress] = useState(0)
  const [refreshing, setRefreshing] = useState(false)
  const [search, setSearch] = useState('')
  const [monthValue, setMonthValue] = useState('all')
  const [yearValue, setYearValue] = useState('all')

  const loadShows = async ({ silent = false } = {}) => {
    if (silent) setRefreshing(true)

    try {
      const data = await fetchAllHistory((pct) => setProgress(pct))
      setShows(data.shows)
    } finally {
      setLoading(false)
      if (silent) setRefreshing(false)
    }
  }

  useEffect(() => {
    if (!historySnapshot) {
      loadShows()
    }
  }, [])
  const monthOptions = useMemo(() => getUniqueShowMonths(shows), [shows])
  const yearOptions = useMemo(
    () => Array.from(new Set(shows.map((show) => show._year).filter(Boolean))).sort((a, b) => b - a),
    [shows],
  )

  const filteredShows = useMemo(() => {
    return shows
      .filter((show) => getSetlistName(show).toLowerCase().includes(search.toLowerCase()))
      .filter((show) => (monthValue === 'all' ? true : String(show._month) === monthValue))
      .filter((show) => (yearValue === 'all' ? true : String(show._year) === yearValue))
      .sort((a, b) => new Date(getShowDate(b) || 0) - new Date(getShowDate(a) || 0))
  }, [monthValue, search, shows, yearValue])

  if (loading) {
    return (
      <div className="rounded-[30px] border border-white/80 bg-white p-8 text-center shadow-lg shadow-pink-100">
        <div className="mx-auto mb-4 h-14 w-14 rounded-full border-4 border-pink-200 border-t-pink-500 animate-spin" />
        <p className="text-sm font-medium text-pink-600">Loading show history... {progress}%</p>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <ChartBox
        title="Show History"
        subtitle="Semua theater show Intan."
        action={(
          <button
            type="button"
            onClick={() => loadShows({ silent: true })}
            disabled={refreshing}
            className="rounded-xl border border-pink-200 bg-pink-50 px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-pink-600 transition-all hover:bg-pink-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {refreshing ? 'Refreshing...' : 'Refresh'}
          </button>
        )}
      >
        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-4">
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search setlist"
            className="rounded-xl border border-pink-100 bg-pink-50 px-3.5 py-2.5 text-sm text-gray-700 outline-none transition-all duration-300 focus:border-pink-300 focus:bg-white"
          />
          <select
            value={monthValue}
            onChange={(event) => setMonthValue(event.target.value)}
            className="rounded-xl border border-pink-100 bg-white px-3.5 py-2.5 text-sm text-gray-700 outline-none transition-all duration-300 focus:border-pink-300"
          >
            <option value="all">All Month</option>
            {monthOptions.map((option) => (
              <option key={`${option.year}-${option.month}`} value={String(option.month)}>
                {option.label}
              </option>
            ))}
          </select>
          <select
            value={yearValue}
            onChange={(event) => setYearValue(event.target.value)}
            className="rounded-xl border border-pink-100 bg-white px-3.5 py-2.5 text-sm text-gray-700 outline-none transition-all duration-300 focus:border-pink-300"
          >
            <option value="all">All Year</option>
            {yearOptions.map((year) => (
              <option key={year} value={String(year)}>
                {year}
              </option>
            ))}
          </select>
          <div className="rounded-xl bg-gray-50 px-3.5 py-2.5 text-sm text-gray-500">
            {filteredShows.length} show ditemukan
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {filteredShows.map((show) => (
            <ShowCardModern key={show._code} show={show} />
          ))}
        </div>
      </ChartBox>
    </div>
  )
}

import { useEffect, useMemo, useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import ChartBox from '../components/ChartBox'
import EventCardModern from '../components/EventCardModern'
import ProfileCard from '../components/ProfileCard'
import ShowCardModern from '../components/ShowCardModern'
import StatsCardModern from '../components/StatsCardModern'
import { fetchMemberProfile, getMemberProfileSnapshot } from '../services/api'
import { fetchAllHistory, getHistorySnapshot } from '../utils/fetchHistory'
import { groupByEvent } from '../utils/groupEvent'
import { formatShowDate, groupBySetlist } from '../utils/groupSetlist'

function shortenLabel(label) {
  return label.length > 20 ? `${label.slice(0, 20)}...` : label
}

function RecapTable({ headerLeft, rows, accent }) {
  const accentClass = accent === 'fuchsia' ? 'bg-fuchsia-50 text-fuchsia-600' : 'bg-pink-50 text-pink-600'

  return (
    <div className="overflow-hidden rounded-3xl border border-gray-100">
      <div className="grid grid-cols-[1fr_auto] bg-gray-50 px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
        <span>{headerLeft}</span>
        <span>Total</span>
      </div>
      <div className="max-h-[420px] overflow-auto">
        {rows.map((row) => (
          <div key={row.name} className="grid grid-cols-[1fr_auto] items-center border-t border-gray-100 px-4 py-3 text-sm">
            <span className="pr-4 text-gray-700">{row.name}</span>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${accentClass}`}>{row.total}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function DashboardModern() {
  const profileSnapshot = getMemberProfileSnapshot()
  const historySnapshot = getHistorySnapshot()
  const [profile, setProfile] = useState(() => profileSnapshot)
  const [shows, setShows] = useState(() => historySnapshot?.shows || [])
  const [events, setEvents] = useState(() => historySnapshot?.events || [])
  const [loading, setLoading] = useState(() => !(profileSnapshot && historySnapshot))
  const [progress, setProgress] = useState(0)
  const [progressLabel, setProgressLabel] = useState('')
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState('')

  const loadDashboard = async ({ silent = false } = {}) => {
    if (silent) setRefreshing(true)

    try {
      const [profileData, historyData] = await Promise.all([
        fetchMemberProfile(182),
        fetchAllHistory((pct, month, year) => {
          setProgress(pct)
          if (month && year) setProgressLabel(`${month}/${year}`)
        }),
      ])

      setProfile(profileData)
      setShows(historyData.shows)
      setEvents(historyData.events)
    } catch (err) {
      if (!silent) {
        setError(err.message || 'Failed to load dashboard')
      }
    } finally {
      setLoading(false)
      if (silent) setRefreshing(false)
    }
  }

  useEffect(() => {
    if (!(profileSnapshot && historySnapshot)) {
      loadDashboard()
    }
  }, [])

  const setlistGroups = useMemo(() => groupBySetlist(shows), [shows])
  const eventGroups = useMemo(() => groupByEvent(events), [events])
  const firstShowDate = shows.length ? formatShowDate(shows[shows.length - 1]) : '-'
  const setlistChartData = setlistGroups.slice(0, 8).map((item) => ({
    ...item,
    shortName: shortenLabel(item.name),
  }))

  const eventChartData = eventGroups.slice(0, 8).map((item) => ({
    ...item,
    shortName: shortenLabel(item.name),
  }))

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="rounded-[26px] border border-white/80 bg-white px-6 py-5 shadow-md shadow-pink-100">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-pink-500" />
              <p className="text-sm font-semibold text-gray-700">Loading Intan data</p>
            </div>
            <span className="rounded-full bg-pink-50 px-2.5 py-1 text-xs font-semibold text-pink-600">{progress}%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-pink-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-pink-500 via-rose-400 to-orange-300 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <ProfileCard loading />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <StatsCardModern key={index} loading />
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-[30px] border border-white/80 bg-white p-8 text-center shadow-lg shadow-pink-100">
        <p className="text-lg font-semibold text-gray-800">Failed to load dashboard</p>
        <p className="mt-2 text-sm text-gray-500">{error}</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => loadDashboard({ silent: true })}
            disabled={refreshing}
            className="rounded-xl border border-pink-200 bg-pink-50 px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-pink-600 transition-all hover:bg-pink-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {refreshing ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>
        <ProfileCard profile={profile} />
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCardModern label="Total Show" value={shows.length} subtitle="Jumlah penampilan teater" />
        <StatsCardModern label="Total Event" value={events.length} subtitle="Jumlah penampilan event" />
        <StatsCardModern label="Total Setlist" value={setlistGroups.length} subtitle="Setlist yang dibawakan" />
        <StatsCardModern label="Show Pertama" value={firstShowDate} subtitle="Tanggal show pertama tercatat" isDate />
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <ChartBox title="Total Show per Setlist" subtitle="Distribusi theater show Nur Intan berdasarkan setlist">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={setlistChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#fce7f3" />
                <XAxis dataKey="shortName" tick={{ fill: '#6b7280', fontSize: 12 }} interval={0} angle={-20} textAnchor="end" height={70} />
                <YAxis allowDecimals={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
                <Tooltip formatter={(value, _name, props) => [value, props.payload.name]} />
                <Bar dataKey="total" radius={[10, 10, 0, 0]} fill="#ec4899" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartBox>

        <ChartBox title="Total Event per Event Name" subtitle="Distribusi event Nur Intan berdasarkan nama event">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={eventChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#fce7f3" />
                <XAxis dataKey="shortName" tick={{ fill: '#6b7280', fontSize: 12 }} interval={0} angle={-20} textAnchor="end" height={70} />
                <YAxis allowDecimals={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
                <Tooltip formatter={(value, _name, props) => [value, props.payload.name]} />
                <Bar dataKey="total" radius={[10, 10, 0, 0]} fill="#d946ef" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartBox>
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <ChartBox title="Show Terakhir" subtitle="Penampilan teater terakhir dari Nur Intan">
          <div className="space-y-4">
            {shows.slice(0, 3).map((show) => (
              <ShowCardModern key={show._code} show={show} />
            ))}
          </div>
        </ChartBox>

        <ChartBox title="Events Terakhir" subtitle="Penampilan event terakhir dari Nur Intan">
          <div className="space-y-4">
            {events.slice(0, 3).map((event) => (
              <EventCardModern key={event._code} event={event} />
            ))}
          </div>
        </ChartBox>
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <ChartBox title="Recap Total Theater Show">
          <RecapTable headerLeft="Setlist" rows={setlistGroups} accent="pink" />
        </ChartBox>

        <ChartBox title="Recap Total Event">
          <RecapTable headerLeft="Event" rows={eventGroups} accent="fuchsia" />
        </ChartBox>
      </section>
    </div>
  )
}

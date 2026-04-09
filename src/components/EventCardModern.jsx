import { getEventDate, getEventTitle } from '../utils/groupEvent'

function formatDate(dateStr) {
  if (!dateStr) return '-'

  const date = new Date(dateStr)
  if (Number.isNaN(date.getTime())) return dateStr

  return date.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function EventCardModern({ event }) {
  return (
    <article className="card-hover overflow-hidden rounded-[22px] border border-white/80 bg-white shadow-md shadow-pink-100">
      <div className="h-1 bg-gradient-to-r from-fuchsia-500 via-pink-500 to-rose-300" />
      <div className="p-4 sm:p-4">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="mb-1.5 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-fuchsia-50 px-2.5 py-0.5 text-[11px] font-semibold text-fuchsia-600">
                Event
              </span>
              {event._year ? (
                <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-[11px] font-medium text-gray-500">
                  {event._year}
                </span>
              ) : null}
            </div>
            <h3 className="text-base font-bold leading-snug text-gray-900">{getEventTitle(event)}</h3>
          </div>
        </div>

        <div className="grid gap-2.5 text-sm text-gray-500">
          <div className="flex items-center gap-2 rounded-xl bg-gray-50 px-3 py-2">
            <span className="font-semibold text-fuchsia-500">Date</span>
            <span>{formatDate(getEventDate(event))}</span>
          </div>
        </div>
      </div>
    </article>
  )
}

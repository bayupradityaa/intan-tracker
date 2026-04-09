import headerIntan from '../assets/header-intan.jpg'

const profileQuote = 'Intan permata yang berkilau, temukan cahayaku di hatimu.'

const ProfileCardSkeleton = () => (
  <div className="overflow-hidden rounded-[28px] border border-white/80 bg-white p-6 shadow-lg shadow-pink-100">
    <div className="h-36 rounded-[24px] skeleton" />
    <div className="-mt-10 flex flex-col gap-6">
      <div className="h-24 w-24 rounded-[24px] border-4 border-white skeleton" />
      <div className="space-y-3">
        <div className="h-7 w-40 rounded-full skeleton" />
        <div className="h-4 w-32 rounded-full skeleton" />
        <div className="h-10 w-full rounded-3xl skeleton" />
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="rounded-2xl border border-pink-100 p-4">
            <div className="h-3 w-16 rounded-full skeleton" />
            <div className="mt-2 h-5 w-24 rounded-full skeleton" />
          </div>
        ))}
      </div>
    </div>
  </div>
)

function formatDate(dateStr) {
  if (!dateStr) return '-'

  const date = new Date(dateStr)
  if (Number.isNaN(date.getTime())) return dateStr

  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function ProfileCard({ profile, loading = false }) {
  if (loading) return <ProfileCardSkeleton />
  if (!profile) return null

  const name = profile.name || profile.member_name || 'Nur Intan'
  const team = profile.team || profile.unit || '-'
  const generation = profile.generation || profile.gen || profile.batch || '-'
  const birthday = profile.birthdate || profile.birthday || profile.born || '-'
  const photo = profile.image || profile.photo || profile.profile_image || profile.picture || ''

  return (
    <section className="card-hover overflow-hidden rounded-[30px] border border-white/80 bg-white shadow-xl shadow-pink-100">
      <div
        className="relative h-40 bg-cover bg-center sm:h-44"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(236, 72, 153, 0.16), rgba(251, 113, 133, 0.1)), url(${headerIntan})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/60 to-white/10" />
        <div className="absolute left-6 top-5 rounded-full border border-white/80 bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-pink-500 shadow-sm shadow-pink-100">
          Profile Highlight
        </div>
      </div>

      <div className="relative px-6 pb-6">
        <div className="-mt-10 space-y-4">
          <div className="flex items-center gap-4">
              <div className="h-28 w-28 shrink-0 overflow-hidden rounded-[28px] border-[4px] border-white bg-pink-50 shadow-md shadow-pink-200">
                {photo ? (
                  <img src={photo} alt={name} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-3xl font-bold text-pink-500">
                    {name.charAt(0)}
                  </div>
                )}
              </div>
              <div className="min-w-0">
                <h1 className="text-4xl font-bold tracking-tight text-gray-900">{name}</h1>
                <p className="mt-1 text-sm text-gray-600">{profileQuote}</p>
              </div>
            </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <InfoChip label="Name" value={name} />
            <InfoChip label="Team" value={team} />
            <InfoChip label="Generation" value={`Gen ${generation}`} />
            <InfoChip label="Birthday" value={formatDate(birthday)} />
          </div>
        </div>
      </div>
    </section>
  )
}

function InfoChip({ label, value }) {
  return (
    <div className="min-h-[70px] rounded-[18px] border border-pink-100 bg-white px-4 py-3 shadow-sm shadow-pink-50">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-pink-400">{label}</p>
      <p className="mt-2 text-l font-semibold leading-tight text-gray-800">
        {value || '-'}
      </p>
    </div>
  )
}

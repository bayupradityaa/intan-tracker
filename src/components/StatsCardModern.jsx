import { useEffect, useRef, useState } from 'react'

function useCountUp(target, duration = 1200) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    if (!target || Number.isNaN(target)) return undefined

    let timer
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return

        let start = 0
        const step = target / (duration / 16)
        timer = setInterval(() => {
          start += step
          if (start >= target) {
            setCount(target)
            clearInterval(timer)
          } else {
            setCount(Math.floor(start))
          }
        }, 16)
        observer.disconnect()
      },
      { threshold: 0.2 },
    )

    if (ref.current) observer.observe(ref.current)

    return () => {
      observer.disconnect()
      if (timer) clearInterval(timer)
    }
  }, [duration, target])

  return { count, ref }
}

const colorMap = {
  pink: {
    bg: 'bg-pink-50',
    icon: 'bg-gradient-to-br from-pink-400 to-pink-600',
    text: 'text-pink-600',
    border: 'border-pink-100',
  },
  rose: {
    bg: 'bg-rose-50',
    icon: 'bg-gradient-to-br from-rose-400 to-rose-600',
    text: 'text-rose-600',
    border: 'border-rose-100',
  },
  purple: {
    bg: 'bg-purple-50',
    icon: 'bg-gradient-to-br from-purple-400 to-purple-600',
    text: 'text-purple-600',
    border: 'border-purple-100',
  },
  fuchsia: {
    bg: 'bg-fuchsia-50',
    icon: 'bg-gradient-to-br from-fuchsia-400 to-fuchsia-600',
    text: 'text-fuchsia-600',
    border: 'border-fuchsia-100',
  },
}

export default function StatsCardModern({ label, value, icon, color = 'pink', subtitle, loading, isDate }) {
  const numericValue = isDate ? 0 : Number.parseInt(value, 10) || 0
  const { count, ref } = useCountUp(numericValue)
  const palette = colorMap[color] || colorMap.pink

  if (loading) {
    return (
      <div className="rounded-[26px] border border-white/80 bg-white p-6 shadow-lg shadow-pink-100">
        <div className="mb-4">
          <div className="h-4 w-24 rounded-full skeleton" />
        </div>
        <div className="mb-2 h-10 w-20 rounded-full skeleton" />
        <div className="h-4 w-32 rounded-full skeleton" />
      </div>
    )
  }

  return (
    <div
      ref={ref}
      className={`card-hover relative overflow-hidden rounded-[26px] border bg-white p-6 shadow-lg shadow-pink-100 ${palette.border}`}
    >
      <div className={`absolute -right-4 -top-4 h-24 w-24 rounded-full ${palette.bg} opacity-80`} />
      <div className="relative">
        <div className="mb-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">{label}</p>
        </div>
        {isDate ? (
          <p className={`text-xl font-bold leading-tight ${palette.text}`}>{value || '-'}</p>
        ) : (
          <p className={`text-4xl font-extrabold leading-none ${palette.text}`}>{count.toLocaleString('id-ID')}</p>
        )}
        {subtitle ? <p className="mt-2 text-sm text-gray-400">{subtitle}</p> : null}
      </div>
    </div>
  )
}

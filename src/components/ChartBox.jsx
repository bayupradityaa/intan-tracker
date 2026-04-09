export default function ChartBox({ title, subtitle, action, children }) {
  return (
    <section className="card-hover rounded-[28px] border border-white/80 bg-white p-5 shadow-lg shadow-pink-100 sm:p-6">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-900">{title}</h2>
          {subtitle ? <p className="mt-1 text-sm text-gray-500">{subtitle}</p> : null}
        </div>
        {action}
      </div>
      {children}
    </section>
  )
}

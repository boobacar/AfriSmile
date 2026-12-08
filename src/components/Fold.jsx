// Bloc repliable sobre, sans JavaScript : le contenu reste dans le HTML
// (donc indexable) mais n'encombre plus la lecture.
export default function Fold({ title, count, children, open = false }) {
  return (
    <details className="group border-t border-slate-200 py-4" open={open}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
        <span>
          {title}
          {count ? <span className="ml-2 text-xs font-normal tabular-nums text-slate-400">{count}</span> : null}
        </span>
        <span className="shrink-0 text-xs font-normal text-slate-400 group-open:hidden">Afficher</span>
        <span className="hidden shrink-0 text-xs font-normal text-slate-400 group-open:inline">Masquer</span>
      </summary>
      <div className="pt-4">{children}</div>
    </details>
  )
}

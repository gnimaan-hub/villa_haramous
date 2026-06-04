export default function SectionBadge({ children }) {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-700/40 bg-gold-900/20">
      <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
      <span className="text-gold-400 text-xs font-sans font-medium tracking-[0.15em] uppercase">
        {children}
      </span>
    </div>
  )
}

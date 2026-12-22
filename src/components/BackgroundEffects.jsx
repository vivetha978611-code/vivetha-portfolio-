export function BackgroundEffects() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Refined executive dark navy gradient base */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_50%_at_50%_-8%,rgba(59,130,246,0.12),transparent_62%),radial-gradient(ellipse_55%_45%_at_90%_20%,rgba(124,58,237,0.09),transparent_60%),radial-gradient(ellipse_45%_40%_at_10%_80%,rgba(37,99,235,0.07),transparent_60%)]" />

      {/* Crisp subtle architectural grid */}
      <div className="bg-grid absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_80%_72%_at_50%_35%,#000_30%,transparent_100%)]" />

      {/* Soft ambient depth orbs (subtle, non-distracting) */}
      <div className="animate-pulse-glow absolute -top-40 left-1/3 h-[26rem] w-[26rem] rounded-full bg-blue-600/12 blur-[120px]" />
      <div
        className="animate-pulse-glow absolute top-1/2 -right-32 h-[24rem] w-[24rem] rounded-full bg-violet-600/10 blur-[130px]"
        style={{ animationDelay: '3s' }}
      />
    </div>
  )
}

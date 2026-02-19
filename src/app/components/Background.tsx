export function Background() {
  return (
    <>
      {/* Blobs */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-24 top-16 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute right-[-140px] top-[-80px] h-[28rem] w-[28rem] rounded-full bg-sky-500/10 blur-3xl" />
        <div className="absolute bottom-[-140px] left-1/3 h-[26rem] w-[26rem] rounded-full bg-fuchsia-500/10 blur-3xl" />
      </div>

      {/* Noise + vignette */}
      <div className="noise-layer -z-10" />
      <div className="vignette-layer -z-10" />
    </>
  );
}

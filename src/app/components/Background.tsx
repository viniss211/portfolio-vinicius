export function Background() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-24 top-16 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl"
             style={{ animation: "floatA 10s ease-in-out infinite" }} />
        <div className="absolute right-[-140px] top-[-80px] h-[28rem] w-[28rem] rounded-full bg-sky-500/10 blur-3xl"
             style={{ animation: "floatB 12s ease-in-out infinite" }} />
        <div className="absolute bottom-[-140px] left-1/3 h-[26rem] w-[26rem] rounded-full bg-fuchsia-500/10 blur-3xl"
             style={{ animation: "floatA 14s ease-in-out infinite" }} />
      </div>

      <div className="noise-layer -z-10" />
      <div className="vignette-layer -z-10" />
    </>
  );
}

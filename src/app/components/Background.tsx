export function Background() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="blob-float-a absolute -left-24 top-16 h-80 w-80 rounded-full blur-3xl bg-[rgb(var(--accent1)/0.12)]" />
        <div className="blob-float-b absolute right-[-140px] top-[-80px] h-[28rem] w-[28rem] rounded-full blur-3xl bg-[rgb(var(--accent2)/0.12)]" />
        <div className="blob-float-c absolute bottom-[-140px] left-1/3 h-[26rem] w-[26rem] rounded-full blur-3xl bg-[rgb(var(--accent1)/0.10)]" />
      </div>

      <div className="noise-layer -z-10" />
      <div className="vignette-layer -z-10" />
    </>
  );
}
/** Soft aurora + starfield used at the top of inner pages. */
export function PageGlow() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px] overflow-hidden">
      <div className="grid-lines absolute inset-0" />
      <div className="stars absolute inset-0" />
      <div className="aurora -left-40 -top-56 h-[520px] w-[640px] bg-[radial-gradient(closest-side,rgba(99,102,241,0.32),transparent)]" />
      <div className="aurora -right-40 -top-24 h-[480px] w-[560px] bg-[radial-gradient(closest-side,rgba(168,85,247,0.22),transparent)] [animation-delay:-9s]" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-canvas" />
    </div>
  );
}

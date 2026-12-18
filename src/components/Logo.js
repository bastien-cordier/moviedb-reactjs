export default function Logo({ className = "" }) {
  return (
    <span className={`inline-flex items-center gap-2 text-cream ${className}`}>
      <span className="font-serif text-[1.65rem] italic leading-none tracking-tight">MyMovie</span>
      <span className="border border-marquee px-1.5 py-1 font-mono text-[10px] font-medium leading-none tracking-[0.2em] text-marquee">
        DB
      </span>
    </span>
  );
}

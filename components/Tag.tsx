export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-accent-soft px-2.5 py-1 text-[13px] leading-none text-accent">
      {children}
    </span>
  );
}

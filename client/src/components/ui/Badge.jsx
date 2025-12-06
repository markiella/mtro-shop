function Badge({ children, className = '' }) {
  return (
    <span className={`inline-flex items-center rounded-full bg-mtro-orange/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-mtro-orange ${className}`}>
      {children}
    </span>
  );
}

export default Badge;

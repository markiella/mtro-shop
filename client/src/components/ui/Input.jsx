function Input({ label, hint, error, className = '', ...props }) {
  return (
    <label className="block text-xs font-medium text-white/80">
      <span className="mb-1 inline-block uppercase tracking-[0.2em] text-[10px] text-white/60">
        {label}
      </span>
      <input
        className={`w-full rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs text-white placeholder:text-white/40 focus:border-mtro-orange focus:outline-none focus:ring-1 focus:ring-mtro-orange ${className}`}
        {...props}
      />
      {hint && !error && (
        <span className="mt-1 block text-[10px] text-white/40">{hint}</span>
      )}
      {error && (
        <span className="mt-1 block text-[10px] text-red-400">{error}</span>
      )}
    </label>
  );
}

export default Input;

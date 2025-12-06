function Select({ label, options, className = '', ...props }) {
  return (
    <label className="block text-xs font-medium text-white/80">
      <span className="mb-1 inline-block uppercase tracking-[0.2em] text-[10px] text-white/60">
        {label}
      </span>
      <select
        className={`w-full rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs text-white focus:border-mtro-orange focus:outline-none focus:ring-1 focus:ring-mtro-orange ${className}`}
        {...props}
      >
        {options?.map((opt) => (
          <option key={opt.value ?? opt} value={opt.value ?? opt} className="bg-slate-900">
            {opt.label ?? opt}
          </option>
        ))}
      </select>
    </label>
  );
}

export default Select;

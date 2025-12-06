function Button({ variant = 'primary', className = '', ...props }) {
  const base = 'inline-flex items-center justify-center rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-black';
  const variants = {
    primary:
      'bg-mtro-orange text-black hover:bg-white shadow-lg shadow-mtro-orange/40 focus-visible:ring-mtro-orange',
    outline:
      'border border-white/40 text-white hover:bg-white/10 focus-visible:ring-white',
    ghost: 'text-white/80 hover:bg-white/10',
  };
  const classes = `${base} ${variants[variant] || variants.primary} ${className}`;
  return <button className={classes} {...props} />;
}

export default Button;

function ProductGallery({ images }) {
  const main = images?.[0];
  return (
    <div className="mtro-podium-card border border-white/10 bg-gradient-to-b from-slate-900 to-black p-4 flex flex-col gap-3">
      <div className="relative h-56 w-full overflow-hidden">
        <div className="absolute inset-x-8 bottom-4 h-6 rounded-full bg-black/80 shadow-podium" />
        <div className="relative flex h-full items-center justify-center">
          <div className="h-24 w-44 rounded-3xl bg-gradient-to-r from-slate-700 to-slate-900 blur-2xl" />
          {main ? (
            <img
              src={main.url}
              alt={main.alt || 'Motorcycle'}
              className="relative z-10 h-32 w-auto object-contain drop-shadow-[0_16px_40px_rgba(0,0,0,0.9)]"
            />
          ) : (
            <span className="relative z-10 text-6xl">🏍️</span>
          )}
        </div>
      </div>
      {images && images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto text-[10px] text-white/60">
          {images.map((img) => (
            <div
              key={img.url}
              className="min-w-[64px] rounded-lg border border-white/10 bg-black/40 px-2 py-1 text-center"
            >
              {img.alt || 'Alt view'}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductGallery;

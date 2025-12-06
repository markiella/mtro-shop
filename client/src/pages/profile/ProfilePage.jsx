import useAuth from '../../hooks/useAuth.js';

function ProfilePage() {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8">
        <p className="text-sm text-white/70">You need to login to view your profile.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 grid gap-4 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <div className="mtro-podium-card border border-white/10 bg-black/50 p-5">
        <h1 className="text-xl font-semibold mb-2">Rider Profile</h1>
        <p className="text-xs text-white/70 mb-4">
          This information is pulled from your MTR-O SHOP account.
        </p>
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between border-b border-white/10 pb-2">
            <dt className="text-white/60">Name</dt>
            <dd className="font-semibold">{user.name || '—'}</dd>
          </div>
          <div className="flex justify-between border-b border-white/10 pb-2">
            <dt className="text-white/60">Email</dt>
            <dd className="font-semibold">{user.email}</dd>
          </div>
          <div className="flex justify-between border-b border-white/10 pb-2">
            <dt className="text-white/60">Role</dt>
            <dd className="font-semibold uppercase text-[11px] tracking-[0.2em]">
              {user.role}
            </dd>
          </div>
        </dl>
      </div>
      <div className="mtro-podium-card border border-white/10 bg-gradient-to-b from-mtro-navy to-black p-5 text-xs">
        <h2 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/60">
          Order Tips
        </h2>
        <p className="text-white/80 mb-2">
          Keep your phone ready. Our team will contact you at your registered number to
          confirm Cash on Delivery orders.
        </p>
        <ul className="list-disc pl-4 space-y-1 text-white/70">
          <li>Double-check your shipping address before placing an order.</li>
          <li>Use the Orders page to track the latest status of your bikes.</li>
        </ul>
      </div>
    </div>
  );
}

export default ProfilePage;

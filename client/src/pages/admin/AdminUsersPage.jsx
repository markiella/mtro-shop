import { useEffect, useState } from 'react';
import apiClient from '../../lib/apiClient.js';
import { ENDPOINTS } from '../../lib/endpoints.js';

function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const res = await apiClient.get(ENDPOINTS.users);
      setUsers(res.data.data.users || []);
    } catch (err) {
      console.error('Failed to load users', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div className="space-y-4 text-xs">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold">Users</h1>
          <p className="text-[11px] text-white/60">
            View customer and admin accounts.
          </p>
        </div>
      </div>
      {loading ? (
        <p className="text-sm text-white/70">Loading users…</p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-black/40">
          <table className="min-w-full text-left text-[11px]">
            <thead className="bg-white/5 uppercase tracking-[0.2em] text-white/60">
              <tr>
                <th className="px-3 py-2">Name</th>
                <th className="px-3 py-2">Email</th>
                <th className="px-3 py-2">Role</th>
                <th className="px-3 py-2 text-right">Active</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-t border-white/5">
                  <td className="px-3 py-2 font-semibold text-white">
                    {u.name || '—'}
                  </td>
                  <td className="px-3 py-2 text-white/80">{u.email}</td>
                  <td className="px-3 py-2 text-white/70 uppercase text-[10px] tracking-[0.2em]">
                    {u.role}
                  </td>
                  <td className="px-3 py-2 text-right text-white/80">
                    {u.isActive ? 'Yes' : 'No'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AdminUsersPage;

'use client';

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const res = await fetch('/api/admin/users');
      const data = await res.json();
      setUsers(data.users || []);
    } catch (error) {
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleBanToggle = async (id: string, currentStatus: boolean) => {
    try {
      const res = await fetch(`/api/users/${id}/ban`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isBanned: !currentStatus })
      });
      if (res.ok) {
        toast.success(`User ${!currentStatus ? 'Banned' : 'Unbanned'}`);
        fetchUsers();
      } else {
        toast.error('Failed to update user');
      }
    } catch (e) {
      toast.error('Error');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold mb-4">Manage Users</h2>
      {loading ? <p>Loading...</p> : (
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="py-2">Name</th>
              <th className="py-2">Email</th>
              <th className="py-2">Role</th>
              <th className="py-2">Status</th>
              <th className="py-2 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user: any) => (
              <tr key={user._id} className="border-b hover:bg-gray-50">
                <td className="py-3 font-medium">{user.name}</td>
                <td className="py-3 text-gray-500">{user.email}</td>
                <td className="py-3 capitalize">{user.role.replace('_', ' ')}</td>
                <td className="py-3">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${user.isBanned ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                    {user.isBanned ? 'Banned' : 'Active'}
                  </span>
                </td>
                <td className="py-3 text-right">
                  {user.role !== 'admin' && (
                    <button 
                      onClick={() => handleBanToggle(user._id, user.isBanned)} 
                      className={`text-sm font-semibold hover:underline ${user.isBanned ? 'text-green-600' : 'text-red-600'}`}
                    >
                      {user.isBanned ? 'Unban' : 'Ban'}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

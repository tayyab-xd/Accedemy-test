'use client';

import { useState, useEffect } from 'react';

export default function AdminUsersPage() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchUsers();
    }, []);

    async function fetchUsers() {
        try {
            const res = await fetch('/api/admin/users');
            const data = await res.json();
            setUsers(data.users || []);
        } catch (error) {
            console.error('Failed to fetch users:', error);
        } finally {
            setLoading(false);
        }
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center py-20">
                <div className="w-10 h-10 border-4 border-navy-700 border-t-red-400 rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="animate-fade-in max-w-5xl">
            <h1 className="text-3xl font-bold mb-2">
                <span className="text-red-400">User</span> Management
            </h1>
            <p className="text-navy-400 mb-8">{users.length} registered users</p>

            {users.length === 0 ? (
                <div className="card text-center py-16">
                    <span className="text-5xl mb-4 block">👥</span>
                    <h2 className="text-xl font-semibold mb-2">No Users Yet</h2>
                    <p className="text-navy-400">No users have registered on the platform.</p>
                </div>
            ) : (
                <div className="table-container">
                    <table className="w-full">
                        <thead>
                            <tr className="table-header">
                                <th className="px-6 py-4 text-left">#</th>
                                <th className="px-6 py-4 text-left">Name</th>
                                <th className="px-6 py-4 text-left">Email</th>
                                <th className="px-6 py-4 text-left">Tests</th>
                                <th className="px-6 py-4 text-left">Avg Score</th>
                                <th className="px-6 py-4 text-left">Joined</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user, i) => (
                                <tr key={user._id} className="table-row">
                                    <td className="px-6 py-4 text-navy-400">{i + 1}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 bg-navy-700 rounded-full flex items-center justify-center text-gold-400 text-sm font-semibold">
                                                {user.name?.charAt(0)?.toUpperCase()}
                                            </div>
                                            <span className="font-medium">{user.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-navy-300">{user.email}</td>
                                    <td className="px-6 py-4">
                                        <span className="bg-navy-800 px-2.5 py-1 rounded-md text-sm font-semibold">
                                            {user.testsAttempted}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${user.avgScore >= 70
                                                ? 'bg-green-500/15 text-green-400'
                                                : user.avgScore >= 50
                                                    ? 'bg-yellow-500/15 text-yellow-400'
                                                    : user.avgScore > 0
                                                        ? 'bg-red-500/15 text-red-400'
                                                        : 'bg-navy-800 text-navy-400'
                                            }`}>
                                            {user.avgScore}%
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-navy-400 text-sm">
                                        {new Date(user.createdAt).toLocaleDateString('en-PK', {
                                            month: 'short',
                                            day: 'numeric',
                                            year: 'numeric',
                                        })}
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

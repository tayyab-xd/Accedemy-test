'use client';

import { useState, useEffect } from 'react';

export default function AdminDashboard() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    async function fetchStats() {
        try {
            const res = await fetch('/api/admin/stats');
            const data = await res.json();
            setStats(data.stats);
        } catch (error) {
            console.error('Failed to fetch stats:', error);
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
                <span className="text-red-400">Admin</span> Dashboard
            </h1>
            <p className="text-navy-400 mb-8">Platform overview and management statistics.</p>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
                {[
                    { label: 'Total Users', value: stats?.totalUsers || 0, icon: '👥', color: 'text-blue-400' },
                    { label: 'Total Questions', value: stats?.totalQuestions || 0, icon: '❓', color: 'text-gold-400' },
                    { label: 'Test Attempts', value: stats?.totalAttempts || 0, icon: '📝', color: 'text-green-400' },
                    { label: 'Verbal Q\'s', value: stats?.verbalQuestions || 0, icon: '🧠', color: 'text-purple-400' },
                    { label: 'Academic Q\'s', value: stats?.academicQuestions || 0, icon: '📚', color: 'text-teal-400' },
                ].map((stat, i) => (
                    <div key={i} className="stat-card">
                        <span className="text-2xl mb-2">{stat.icon}</span>
                        <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                        <div className="text-xs text-navy-400 mt-1">{stat.label}</div>
                    </div>
                ))}
            </div>

            <div className="card">
                <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
                <div className="grid md:grid-cols-3 gap-4">
                    <a href="/admin/questions" className="card-hover bg-gradient-to-br from-gold-500/10 to-gold-500/5 border-gold-500/20 text-center">
                        <span className="text-3xl mb-2 block">➕</span>
                        <span className="font-medium">Manage Questions</span>
                    </a>
                    <a href="/admin/users" className="card-hover bg-gradient-to-br from-blue-500/10 to-blue-500/5 border-blue-500/20 text-center">
                        <span className="text-3xl mb-2 block">👥</span>
                        <span className="font-medium">View Users</span>
                    </a>
                    <a href="/admin/attempts" className="card-hover bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20 text-center">
                        <span className="text-3xl mb-2 block">📊</span>
                        <span className="font-medium">View Attempts</span>
                    </a>
                </div>
            </div>
        </div>
    );
}

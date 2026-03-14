'use client';

import { useState, useEffect } from 'react';

export default function ProfilePage() {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProfile();
    }, []);

    async function fetchProfile() {
        try {
            const res = await fetch('/api/user/profile');
            const data = await res.json();
            setProfile(data);
        } catch (error) {
            console.error('Failed to fetch profile:', error);
        } finally {
            setLoading(false);
        }
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center py-20">
                <div className="w-10 h-10 border-4 border-navy-700 border-t-gold-400 rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!profile) return <p className="text-navy-400">Failed to load profile.</p>;

    return (
        <div className="animate-fade-in max-w-3xl">
            <h1 className="text-3xl font-bold mb-8">
                <span className="gradient-text">My Profile</span>
            </h1>

            {/* User Info Card */}
            <div className="card mb-6">
                <div className="flex items-center gap-5 mb-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-gold-400 to-gold-600 rounded-2xl flex items-center justify-center text-navy-950 text-3xl font-bold shadow-lg shadow-gold-500/20">
                        {profile.user?.name?.charAt(0)?.toUpperCase() || 'U'}
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold">{profile.user?.name}</h2>
                        <p className="text-navy-400">{profile.user?.email}</p>
                        <span className="inline-flex items-center gap-1 bg-gold-500/10 text-gold-400 text-xs font-medium px-3 py-1 rounded-full mt-2 border border-gold-500/20">
                            {profile.user?.role === 'admin' ? '⭐ Admin' : '🎓 Student'}
                        </span>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="stat-card">
                    <span className="text-3xl mb-2">📝</span>
                    <div className="text-3xl font-bold gradient-text">{profile.stats?.testsAttempted || 0}</div>
                    <div className="text-sm text-navy-400 mt-1">Tests Attempted</div>
                </div>
                <div className="stat-card">
                    <span className="text-3xl mb-2">🎯</span>
                    <div className="text-3xl font-bold gradient-text">{profile.stats?.avgScore || 0}%</div>
                    <div className="text-sm text-navy-400 mt-1">Average Score</div>
                </div>
                <div className="stat-card">
                    <span className="text-3xl mb-2">📅</span>
                    <div className="text-lg font-bold gradient-text">
                        {profile.stats?.lastAttempt
                            ? new Date(profile.stats.lastAttempt.date).toLocaleDateString('en-PK', { month: 'short', day: 'numeric', year: 'numeric' })
                            : 'No attempts yet'}
                    </div>
                    <div className="text-sm text-navy-400 mt-1">Last Attempt</div>
                </div>
            </div>

            {/* Last Test Details */}
            {profile.stats?.lastAttempt && (
                <div className="card">
                    <h3 className="text-lg font-semibold mb-4">Last Test Result</h3>
                    <div className="flex items-center gap-4">
                        <span className="text-2xl">{profile.stats.lastAttempt.testType === 'verbal' ? '🧠' : '📚'}</span>
                        <div>
                            <p className="font-medium capitalize">{profile.stats.lastAttempt.testType} Intelligence Test</p>
                            <p className="text-navy-400 text-sm">
                                Score: {profile.stats.lastAttempt.score}/{profile.stats.lastAttempt.totalQuestions} •{' '}
                                {Math.round((profile.stats.lastAttempt.score / profile.stats.lastAttempt.totalQuestions) * 100)}%
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

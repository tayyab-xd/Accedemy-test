'use client';

import { useState, useEffect } from 'react';

export default function HistoryPage() {
    const [attempts, setAttempts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchHistory();
    }, []);

    async function fetchHistory() {
        try {
            const res = await fetch('/api/tests/history');
            const data = await res.json();
            setAttempts(data.attempts || []);
        } catch (error) {
            console.error('Failed to fetch history:', error);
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

    return (
        <div className="animate-fade-in max-w-4xl">
            <h1 className="text-3xl font-bold mb-2">
                <span className="gradient-text">Test History</span>
            </h1>
            <p className="text-navy-400 mb-8">View all your previous test attempts and scores.</p>

            {attempts.length === 0 ? (
                <div className="card text-center py-16">
                    <span className="text-5xl mb-4 block">📋</span>
                    <h2 className="text-xl font-semibold mb-2">No Tests Yet</h2>
                    <p className="text-navy-400">You haven&apos;t attempted any tests yet. Start a test to see your history here.</p>
                </div>
            ) : (
                <div className="table-container">
                    <table className="w-full">
                        <thead>
                            <tr className="table-header">
                                <th className="px-6 py-4 text-left">#</th>
                                <th className="px-6 py-4 text-left">Test Type</th>
                                <th className="px-6 py-4 text-left">Score</th>
                                <th className="px-6 py-4 text-left">Percentage</th>
                                <th className="px-6 py-4 text-left">Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {attempts.map((attempt, i) => {
                                const percentage = Math.round((attempt.score / attempt.totalQuestions) * 100);
                                return (
                                    <tr key={attempt._id} className="table-row">
                                        <td className="px-6 py-4 text-navy-400">{i + 1}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <span>{attempt.testType === 'verbal' ? '🧠' : '📚'}</span>
                                                <span className="capitalize font-medium">{attempt.testType}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 font-semibold">
                                            {attempt.score}/{attempt.totalQuestions}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${percentage >= 70
                                                    ? 'bg-green-500/15 text-green-400'
                                                    : percentage >= 50
                                                        ? 'bg-yellow-500/15 text-yellow-400'
                                                        : 'bg-red-500/15 text-red-400'
                                                }`}>
                                                {percentage}%
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-navy-400 text-sm">
                                            {new Date(attempt.createdAt).toLocaleDateString('en-PK', {
                                                month: 'short',
                                                day: 'numeric',
                                                year: 'numeric',
                                            })}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

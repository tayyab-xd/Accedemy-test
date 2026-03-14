'use client';

import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

export default function DashboardPage() {
    const { user } = useAuth();

    const quickLinks = [
        {
            href: '/verbal',
            icon: '🧠',
            title: 'Verbal Intelligence Test',
            desc: 'Synonyms, antonyms, analogies & more',
            gradient: 'from-purple-500/20 to-blue-500/20',
            border: 'border-purple-500/20',
        },
        {
            href: '/academic',
            icon: '📚',
            title: 'Academic Test',
            desc: 'Math, English, GK & Physics',
            gradient: 'from-emerald-500/20 to-teal-500/20',
            border: 'border-emerald-500/20',
        },
        {
            href: '/non-verbal',
            icon: '🔷',
            title: 'Non-Verbal Test',
            desc: 'Pattern recognition & visual reasoning',
            gradient: 'from-orange-500/20 to-amber-500/20',
            border: 'border-orange-500/20',
        },
        {
            href: '/history',
            icon: '📊',
            title: 'Test History',
            desc: 'View your past test results',
            gradient: 'from-rose-500/20 to-pink-500/20',
            border: 'border-rose-500/20',
        },
    ];

    return (
        <div className="animate-fade-in max-w-5xl">
            {/* Welcome */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">
                    Welcome back, <span className="gradient-text">{user?.name || 'User'}</span> 👋
                </h1>
                <p className="text-navy-400">Ready to continue your test preparation? Pick a test below to get started.</p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                    { label: 'Available Tests', value: '2', icon: '📝' },
                    { label: 'Questions / Test', value: '30', icon: '❓' },
                    { label: 'Time / Test', value: '30m', icon: '⏱️' },
                    { label: 'Unlimited', value: 'Attempts', icon: '🔄' },
                ].map((stat, i) => (
                    <div key={i} className="stat-card">
                        <span className="text-2xl mb-2">{stat.icon}</span>
                        <div className="text-xl font-bold gradient-text">{stat.value}</div>
                        <div className="text-xs text-navy-400 mt-1">{stat.label}</div>
                    </div>
                ))}
            </div>

            {/* Quick Links */}
            <h2 className="text-xl font-semibold mb-4">Start a Test</h2>
            <div className="grid md:grid-cols-2 gap-4">
                {quickLinks.map((link, i) => (
                    <Link key={i} href={link.href}>
                        <div className={`card-hover group bg-gradient-to-br ${link.gradient} border ${link.border}`}>
                            <div className="flex items-start gap-4">
                                <span className="text-4xl group-hover:scale-110 transition-transform duration-300">{link.icon}</span>
                                <div>
                                    <h3 className="font-semibold text-lg mb-1">{link.title}</h3>
                                    <p className="text-navy-400 text-sm">{link.desc}</p>
                                    <span className="inline-flex items-center gap-1 text-gold-400 text-sm mt-3 font-medium group-hover:gap-2 transition-all">
                                        Start Test →
                                    </span>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}

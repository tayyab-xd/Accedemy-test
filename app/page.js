'use client';

import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { useState, useEffect } from 'react';

export default function HomePage() {
    const { user, loading } = useAuth();
    const [mounted, setMounted] = useState(false);

    useEffect(() => { setMounted(true); }, []);

    if (!mounted) return null;

    return (
        <div className="min-h-screen bg-navy-950 relative overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-navy-500/10 rounded-full blur-3xl"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-olive-500/5 rounded-full blur-3xl"></div>
            </div>

            {/* Navigation */}
            <nav className="relative z-10 flex items-center justify-between px-6 md:px-12 py-5 border-b border-navy-800/50 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-gold-400 to-gold-600 rounded-xl flex items-center justify-center font-bold text-navy-950 text-lg">
                        P
                    </div>
                    <span className="text-xl font-bold">
                        <span className="gradient-text">PakForce</span> Prep
                    </span>
                </div>
                <div className="flex items-center gap-4">
                    {loading ? null : user ? (
                        <Link href={user.role === 'admin' ? '/admin' : '/dashboard'} className="btn-primary text-sm">
                            Dashboard →
                        </Link>
                    ) : (
                        <>
                            <Link href="/login" className="btn-secondary text-sm">
                                Login
                            </Link>
                            <Link href="/signup" className="btn-primary text-sm">
                                Sign Up Free
                            </Link>
                        </>
                    )}
                </div>
            </nav>

            {/* Hero Section */}
            <main className="relative z-10">
                <section className="flex flex-col items-center justify-center text-center px-6 py-24 md:py-36">
                    <div className="animate-fade-in">
                        <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-4 py-1.5 mb-8">
                            <span className="w-2 h-2 bg-gold-400 rounded-full animate-pulse"></span>
                            <span className="text-gold-400 text-sm font-medium">Pakistan Army & Navy Test Preparation</span>
                        </div>

                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold max-w-4xl leading-tight mb-6">
                            Ace Your <span className="gradient-text">Initial Tests</span> with Confidence
                        </h1>

                        <p className="text-navy-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
                            Practice with real MCQ-based tests for Verbal Intelligence, Academic subjects,
                            and Non-Verbal reasoning. Track your progress and improve your scores.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center gap-4">
                            <Link href="/signup" className="btn-primary text-lg px-8 py-4 animate-pulse-glow">
                                🎯 Start Preparing Now
                            </Link>
                            <Link href="/login" className="btn-secondary text-lg px-8 py-4">
                                Already a member?
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Features */}
                <section className="px-6 md:px-12 py-20 max-w-6xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
                        Everything You Need to <span className="gradient-text">Succeed</span>
                    </h2>
                    <p className="text-navy-400 text-center mb-16 max-w-xl mx-auto">
                        Comprehensive preparation tools designed specifically for Pakistan Armed Forces initial tests.
                    </p>

                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            {
                                icon: '🧠',
                                title: 'Verbal Intelligence',
                                desc: 'Synonyms, antonyms, analogies, and sentence completion tests with 30-minute timed sessions.',
                            },
                            {
                                icon: '📚',
                                title: 'Academic Tests',
                                desc: 'Mathematics, English, General Knowledge & Physics MCQs covering all initial test topics.',
                            },
                            {
                                icon: '📊',
                                title: 'Score Tracking',
                                desc: 'View your test history, track improvement over time, and identify weak areas.',
                            },
                            {
                                icon: '⏱️',
                                title: 'Timed Practice',
                                desc: 'Real exam conditions with 30-minute countdown timers for authentic test experience.',
                            },
                            {
                                icon: '🎯',
                                title: 'Instant Results',
                                desc: 'Get immediate feedback with detailed score breakdowns after every test attempt.',
                            },
                            {
                                icon: '🔒',
                                title: 'Secure Platform',
                                desc: 'Your data is protected with encrypted passwords and secure authentication.',
                            },
                        ].map((feature, i) => (
                            <div key={i} className="card-hover group" style={{ animationDelay: `${i * 100}ms` }}>
                                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{feature.icon}</div>
                                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                                <p className="text-navy-400 text-sm leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Stats Section */}
                <section className="px-6 md:px-12 py-20">
                    <div className="max-w-4xl mx-auto glass p-12 text-center">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            {[
                                { value: '30', label: 'Questions/Test' },
                                { value: '30', label: 'Minutes/Test' },
                                { value: '2', label: 'Test Types' },
                                { value: '∞', label: 'Attempts' },
                            ].map((stat, i) => (
                                <div key={i}>
                                    <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">{stat.value}</div>
                                    <div className="text-navy-400 text-sm">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="border-t border-navy-800/50 px-6 md:px-12 py-8 text-center">
                    <p className="text-navy-500 text-sm">
                        © 2024 PakForce Prep. Built for aspiring soldiers and sailors of Pakistan. 🇵🇰
                    </p>
                </footer>
            </main>
        </div>
    );
}

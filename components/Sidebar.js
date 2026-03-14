'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

const menuItems = [
    { href: '/profile', label: 'Profile', icon: '👤' },
    { href: '/verbal', label: 'Verbal Test', icon: '🧠' },
    { href: '/academic', label: 'Academic Test', icon: '📚' },
    { href: '/non-verbal', label: 'Non-Verbal Test', icon: '🔷' },
    { href: '/history', label: 'Test History', icon: '📊' },
];

export default function Sidebar({ isOpen, onClose }) {
    const pathname = usePathname();
    const { user, logout } = useAuth();

    return (
        <>
            {/* Mobile overlay */}
            {isOpen && (
                <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onClose}></div>
            )}

            {/* Sidebar */}
            <aside className={`
        fixed top-0 left-0 h-full w-72 bg-navy-900/95 backdrop-blur-xl border-r border-navy-700/50
        z-50 flex flex-col transition-transform duration-300
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:relative lg:z-auto
      `}>
                {/* Logo */}
                <div className="flex items-center gap-3 px-6 py-6 border-b border-navy-700/50">
                    <div className="w-10 h-10 bg-gradient-to-br from-gold-400 to-gold-600 rounded-xl flex items-center justify-center font-bold text-navy-950 text-lg">
                        P
                    </div>
                    <div>
                        <span className="text-lg font-bold gradient-text">PakForce</span>
                        <span className="text-lg font-bold text-white"> Prep</span>
                    </div>
                    <button className="ml-auto lg:hidden text-navy-400 hover:text-white" onClick={onClose}>
                        ✕
                    </button>
                </div>

                {/* User Info */}
                <div className="px-6 py-4 border-b border-navy-700/30">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-navy-700 rounded-full flex items-center justify-center text-gold-400 font-semibold">
                            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                        </div>
                        <div>
                            <p className="text-sm font-medium text-white">{user?.name || 'User'}</p>
                            <p className="text-xs text-navy-400">{user?.email || ''}</p>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
                    <p className="text-xs font-semibold text-navy-500 uppercase tracking-wider px-4 mb-3">Menu</p>
                    {menuItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={isActive ? 'sidebar-link-active' : 'sidebar-link'}
                                onClick={onClose}
                            >
                                <span className="text-xl">{item.icon}</span>
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}

                    {user?.role === 'admin' && (
                        <>
                            <div className="border-t border-navy-700/30 my-4"></div>
                            <p className="text-xs font-semibold text-navy-500 uppercase tracking-wider px-4 mb-3">Admin</p>
                            <Link
                                href="/admin"
                                className={pathname.startsWith('/admin') ? 'sidebar-link-active' : 'sidebar-link'}
                                onClick={onClose}
                            >
                                <span className="text-xl">⚙️</span>
                                <span>Admin Panel</span>
                            </Link>
                        </>
                    )}
                </nav>

                {/* Logout */}
                <div className="px-4 py-4 border-t border-navy-700/50">
                    <button
                        onClick={logout}
                        className="sidebar-link w-full text-red-400 hover:text-red-300 hover:bg-red-500/10"
                    >
                        <span className="text-xl">🚪</span>
                        <span>Logout</span>
                    </button>
                </div>
            </aside>
        </>
    );
}

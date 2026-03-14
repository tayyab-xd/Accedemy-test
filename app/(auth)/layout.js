export default function AuthLayout({ children }) {
    return (
        <div className="min-h-screen bg-navy-950 flex items-center justify-center px-4 relative overflow-hidden">
            {/* Background effects */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-navy-500/10 rounded-full blur-3xl"></div>
            </div>
            <div className="relative z-10 w-full max-w-md">
                {children}
            </div>
        </div>
    );
}

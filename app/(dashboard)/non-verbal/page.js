export default function NonVerbalPage() {
    return (
        <div className="animate-fade-in max-w-2xl mx-auto text-center py-20">
            <span className="text-7xl mb-6 block">🚧</span>
            <h1 className="text-3xl font-bold mb-4">Non-Verbal Test Section</h1>
            <p className="text-navy-400 text-lg mb-2">
                This section is currently under construction.
            </p>
            <p className="text-navy-500 text-sm mb-8">
                Coming soon: Pattern recognition, visual reasoning, and image-based MCQs.
            </p>
            <div className="card inline-block">
                <div className="flex items-center gap-3 text-gold-400">
                    <span className="text-xl">🔔</span>
                    <span className="text-sm font-medium">We&apos;ll notify you when this section is ready!</span>
                </div>
            </div>
        </div>
    );
}

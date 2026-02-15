export default function Overlay() {
    return (
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none flex flex-col justify-between p-8 z-10">
            <header className="flex justify-between items-start animate-fade-in">
                <div>
                    <h1 className="text-4xl font-bold tracking-tighter">THE VOID</h1>
                    <p className="text-sm text-gray-400 mt-1">Creative Developer</p>
                </div>
                <nav className="pointer-events-auto">
                    <ul className="flex gap-6 text-sm">
                        <li><a href="#" className="hover:text-void-accent transition-colors">Work</a></li>
                        <li><a href="#" className="hover:text-void-accent transition-colors">About</a></li>
                        <li><a href="#" className="hover:text-void-accent transition-colors">Contact</a></li>
                    </ul>
                </nav>
            </header>

            <footer className="animate-fade-in animation-delay-500">
                <div className="max-w-md">
                    <h2 className="text-2xl font-light mb-4">Entering the Unknown</h2>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        Exploring the boundaries of digital space through interactive 3D experiences.
                        Drag to rotate. Immerse in the depth.
                    </p>
                    <button className="mt-6 pointer-events-auto border border-white/20 px-6 py-2 text-sm hover:bg-white hover:text-black transition-all">
                        Explore Portfolio
                    </button>
                </div>
            </footer>
        </div>
    )
}

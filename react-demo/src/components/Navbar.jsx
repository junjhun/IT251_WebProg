function Navbar({ brandName, onlineCount, totalCount, isDark, onToggleDark }) {
    return (
        <nav className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-700 dark:bg-slate-900/90">
            <div className="mx-auto flex max-w-5xl items-center justify-between p-4">
                <div className="flex items-center gap-2.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-200 text-xs font-semibold text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                        <h1 className="text-lg font-extra-bold">IT251</h1>
                    </span>
                    <h1 className="text-lg font-extrabold text-slate-700 dark:text-slate-300">
                        {brandName}
                    </h1>
                </div>

                <div className="flex items-center gap-3">
                    <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-700 dark:text-emerald-100">
                        Online: {onlineCount} / {totalCount}
                    </span>

                    <button
                        onClick={onToggleDark}
                        className="cursor-pointer rounded-lg border border-slate-300 bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-200 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700">
                        {isDark ? 'Light Mode' : 'Dark Mode'}
                    </button>
                </div>
            </div>

        </nav>
    );
}

export default Navbar;
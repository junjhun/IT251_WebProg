function MemberCard({
                        id,
                        name,
                        role,
                        department,
                        isOnline,
                        onToggleStatus,
                        onDelete,
                    }) {
        return (
            <article className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                <div>
                    <div className="flex items-start justify-between gap-2">
                        <div>
                            <h3 className="text-base font-bold text-slate-700 dark:text-slate-300">{name}</h3>
                            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{role} - {department}</p>
                        </div>

                        <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ${isOnline
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-700 dark:text-emerald-100"
                            : "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-100"
                            }`}
                          >
                            {isOnline ? 'Online' : 'Offline'}
                        </span>
                    </div>
                </div>

                <div className="mt-5 flex items-center gap-2">
                    <button
                        onClick={()=> onToggleStatus(id)}
                        className="flex-1 cursor-pointer rounded-lg border border-slate-300 bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-200 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                    >
                        {isOnline ? 'Set Offline' : 'Set Online'}
                    </button>

                    <button
                        onClick={()=> onDelete(id)}
                        className="cursor-pointer rounded-xl border border-rose-500 bg-rose-500 px-3 py-1 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-rose-600 focus:outline-none focus:ring-1 focus:ring-rose-500 dark:border-rose-400 dark:bg-rose-400 dark:hover:bg-rose-500"
                    >
                        Remove
                    </button>
                </div>
            </article>
        );
    }

    export default MemberCard;
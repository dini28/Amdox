// children: buttons shown beside the title. tabs: a <DashboardTabs /> shown below it.
const DashboardHeader = ({ title, highlight, badges = [], description, tabs, children }) => {
    return (
        <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="min-w-0">
                    {badges.length > 0 && (
                        <div className="hidden sm:flex items-center gap-3 mb-3">
                            {badges.map((badge) => (
                                <span
                                    key={badge.text}
                                    className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest ${badge.highlight
                                        ? "text-brand-600 bg-brand-50"
                                        : "text-slate-500"
                                        }`}
                                >
                                    {badge.text}
                                </span>
                            ))}
                        </div>
                    )}
                    <h1 className="text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-tight break-words">
                        {title} <span className="text-brand-600">{highlight}</span>
                    </h1>
                    <p className="text-slate-500 mt-1 text-sm sm:text-base font-medium">{description}</p>
                </div>

                {children && <div className="flex flex-wrap items-center gap-2 shrink-0">{children}</div>}
            </div>
            {tabs}
        </div>
    );
};

export default DashboardHeader;

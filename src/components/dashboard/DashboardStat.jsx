const DashboardStat = ({ label, value, subtext, icon, onClick }) => {
    const Icon = icon;
    return (
        <button
            type="button"
            onClick={onClick}
            className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 p-4 lg:p-5 text-left bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-brand-300 hover:shadow-md transition-all"
        >
            <span className="w-10 h-10 lg:w-12 lg:h-12 shrink-0 bg-brand-50 text-brand-600 rounded-xl flex items-center justify-center">
                <Icon className="w-5 h-5" />
            </span>
            <span className="min-w-0">
                <span className="block text-2xl font-black text-slate-900 leading-none">{value}</span>
                <span className="block text-sm font-bold text-slate-700 mt-1.5">{label}</span>
                {subtext && <span className="block text-xs text-slate-500 mt-0.5">{subtext}</span>}
            </span>
        </button>
    );
};

export default DashboardStat;

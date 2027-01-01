const DashboardPanel = ({ title, subtitle, action, children }) => (
    <section className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 sm:px-6 sm:py-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100">
            <div>
                <h2 className="text-lg font-black text-slate-900 tracking-tight">{title}</h2>
                {subtitle && <p className="text-xs text-slate-500 font-medium mt-0.5">{subtitle}</p>}
            </div>
            {action}
        </div>
        {children}
    </section>
);

export default DashboardPanel;

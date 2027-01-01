import { cn } from '../../../utils/cn';

// Equal-width on phones, content-width from tablet up
const DashboardTabs = ({ tabs, active, onChange }) => (
    <div className="flex gap-1 p-1.5 bg-white border border-slate-200 rounded-2xl shadow-sm w-full sm:w-fit">
        {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === active;
            return (
                <button
                    key={tab.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onChange(tab.id)}
                    className={cn(
                        "flex-1 sm:flex-none min-h-11 flex items-center justify-center gap-2 px-2 sm:px-5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-colors",
                        isActive ? "bg-primary text-white" : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                    )}
                >
                    {Icon && <Icon className="hidden sm:block w-4 h-4" />}
                    {tab.label}
                    {tab.count > 0 && (
                        <span className={cn("min-w-5 px-1.5 py-0.5 rounded-full text-[10px]", isActive ? "bg-white text-ink" : "bg-brand-100 text-brand-700")}>
                            {tab.count}
                        </span>
                    )}
                </button>
            );
        })}
    </div>
);

export default DashboardTabs;

import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { cn } from '../utils/cn';
import { employerNavItems, seekerNavItems } from './navItems';

// Main navigation below the lg breakpoint, where the sidebar is hidden
const BottomNav = () => {
    const { user } = useAuth();
    const { pathname } = useLocation();
    if (!user) return null;

    const items = (user.role === 'employer' ? employerNavItems : seekerNavItems).filter(item => item.inBottomBar);

    return (
        <nav aria-label="Main" className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 pb-[env(safe-area-inset-bottom)]">
            <div className="grid grid-cols-5 max-w-2xl mx-auto">
                {items.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            aria-current={isActive ? 'page' : undefined}
                            className={cn("h-16 flex flex-col items-center justify-center gap-1 text-[11px] font-bold", isActive ? "text-brand-600" : "text-slate-500")}
                        >
                            <span className={cn("px-4 py-1 rounded-full", isActive && "bg-brand-100")}><Icon className="w-5 h-5" /></span>
                            {item.shortLabel || item.label}
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
};

export default BottomNav;

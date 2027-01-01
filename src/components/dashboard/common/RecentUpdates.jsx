import { useNavigate } from 'react-router-dom';
import { useJobContext } from '../../../context/JobContext';
import DashboardPanel from './DashboardPanel';

const RecentUpdates = () => {
    const navigate = useNavigate();
    const { user, notifications } = useJobContext();

    return (
        <DashboardPanel
            title="Recent updates"
            action={<button type="button" onClick={() => navigate(`/messages/${user.role}?tab=notifications`)} className="min-h-11 text-sm font-bold text-brand-600 hover:underline">View all</button>}
        >
            <ul className="divide-y divide-slate-100">
                {notifications.slice(0, 4).map((notification) => (
                    <li key={notification.id} className="px-5 py-4 sm:px-6 flex gap-3">
                        <span className={`mt-1.5 w-2 h-2 shrink-0 rounded-full ${notification.read ? 'bg-slate-200' : 'bg-primary'}`} />
                        <div className="min-w-0">
                            <p className="text-sm font-bold text-slate-900">{notification.title}</p>
                            <p className="text-sm text-slate-500">{notification.message}</p>
                            <p className="text-xs text-slate-500 mt-1">{notification.time}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </DashboardPanel>
    );
};

export default RecentUpdates;

import { ChevronRight, Sparkles } from 'lucide-react';
import { useJobContext } from '../../../context/JobContext';
import DashboardPanel from '../common/DashboardPanel';
import EmptyState from '../common/EmptyState';

const RecommendedJobs = ({ onJobClick, onViewAll }) => {
    const { jobs, user } = useJobContext();
    const notApplied = jobs.filter(job => !user.appliedJobs.includes(job.id)).slice(0, 4);

    return (
        <DashboardPanel
            title="Jobs to explore"
            subtitle="Open roles you haven't applied to"
            action={<button type="button" onClick={onViewAll} className="min-h-11 text-sm font-bold text-brand-600 hover:underline">View all</button>}
        >
            {notApplied.length > 0 ? (
                <ul className="divide-y divide-slate-100">
                    {notApplied.map((job) => (
                        <li key={job.id}>
                            <button type="button" onClick={() => onJobClick(job)} className="w-full px-5 py-4 sm:px-6 flex items-center gap-4 text-left hover:bg-slate-50 transition-colors">
                                <span className="w-11 h-11 shrink-0 rounded-xl bg-brand-50 text-brand-600 font-black text-lg flex items-center justify-center uppercase">{job.company[0]}</span>
                                <span className="flex-1 min-w-0">
                                    <span className="block font-bold text-slate-900">{job.title}</span>
                                    <span className="block text-sm text-slate-500">{job.company} · {job.location}</span>
                                    <span className="block text-sm font-bold text-slate-700 mt-0.5">{job.salary}</span>
                                </span>
                                <ChevronRight className="w-5 h-5 shrink-0 text-slate-400" />
                            </button>
                        </li>
                    ))}
                </ul>
            ) : (
                <EmptyState icon={Sparkles} title="You're all caught up" message="You have applied to every open role." />
            )}
        </DashboardPanel>
    );
};

export default RecommendedJobs;

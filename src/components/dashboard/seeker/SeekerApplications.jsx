import { useState } from 'react';
import { Briefcase } from 'lucide-react';
import { useJobContext } from '../../../context/JobContext';
import { APPLICATION_STATUSES } from '../../../utils/applicationStatus';
import { timeAgo } from '../../../utils/time';
import ConfirmButton from '../common/ConfirmButton';
import DashboardPanel from '../common/DashboardPanel';
import EmptyState from '../common/EmptyState';
import StatusBadge from '../common/StatusBadge';

const SeekerApplications = ({ onJobClick, onFindJobs, limit, onViewAll }) => {
    const { user, withdrawApplication } = useJobContext();
    const [status, setStatus] = useState('All');

    const matching = user.applications.filter(a => status === 'All' || a.status === status);
    const visible = limit ? matching.slice(0, limit) : matching;

    const action = limit
        ? user.applications.length > 0 && <button type="button" onClick={onViewAll} className="min-h-11 text-sm font-bold text-brand-600 hover:underline">View all</button>
        : (
            <select aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)} className="min-h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700">
                {['All', ...APPLICATION_STATUSES].map(option => <option key={option}>{option}</option>)}
            </select>
        );

    return (
        <DashboardPanel title={limit ? 'Recent applications' : 'My applications'} subtitle="Track where each one stands" action={action}>
            {visible.length > 0 ? (
                <ul className="divide-y divide-slate-100">
                    {visible.map((application) => (
                        <li key={application.jobId} className="px-5 py-4 sm:px-6 flex flex-col md:flex-row md:items-center gap-3 md:gap-6">
                            <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between md:justify-start gap-3">
                                    <h3 className="font-bold text-slate-900">{application.title}</h3>
                                    <StatusBadge status={application.status} />
                                </div>
                                <p className="text-sm text-slate-500 mt-0.5">{application.company} · {application.location}</p>
                                <p className="text-xs text-slate-500 mt-1">
                                    Applied {timeAgo(application.appliedAt).toLowerCase()}
                                    {(!application.job || application.job.isClosed) && ' · No longer accepting applications'}
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-1 -ml-3 md:ml-0">
                                {application.job && (
                                    <button type="button" onClick={() => onJobClick(application.job)} className="min-h-11 px-3 rounded-xl text-sm font-bold text-brand-600 hover:bg-brand-50 transition-colors">
                                        View job
                                    </button>
                                )}
                                {!limit && <ConfirmButton label="Withdraw" question="Withdraw this?" onConfirm={() => withdrawApplication(application.jobId)} />}
                            </div>
                        </li>
                    ))}
                </ul>
            ) : user.applications.length > 0 ? (
                <p className="px-6 py-12 text-center text-sm text-slate-500">No applications with this status.</p>
            ) : (
                <EmptyState icon={Briefcase} title="No applications yet" message="Jobs you apply to will appear here with their status." actionLabel="Find jobs" onAction={onFindJobs} />
            )}
        </DashboardPanel>
    );
};

export default SeekerApplications;

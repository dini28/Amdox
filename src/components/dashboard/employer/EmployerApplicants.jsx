import { useState } from 'react';
import { Mail, Users } from 'lucide-react';
import { useJobContext } from '../../../context/JobContext';
import { APPLICATION_STATUSES, STATUS_STYLES } from '../../../utils/applicationStatus';
import { timeAgo } from '../../../utils/time';
import DashboardPanel from '../common/DashboardPanel';
import EmptyState from '../common/EmptyState';

const filterClass = "min-h-11 w-full sm:w-auto sm:max-w-56 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700";

// limit: show only the latest few, without filters
const EmployerApplicants = ({ limit, initialJobId = 'all', onViewAll }) => {
    const { myJobs, myApplicants, setApplicationStatus } = useJobContext();
    const [jobId, setJobId] = useState(initialJobId);
    const [status, setStatus] = useState('All');

    const matching = myApplicants.filter(a => (jobId === 'all' || a.jobId === jobId) && (status === 'All' || a.status === status));
    const visible = limit ? matching.slice(0, limit) : matching;

    const action = myApplicants.length > 0 && (limit
        ? <button type="button" onClick={onViewAll} className="min-h-11 text-sm font-bold text-brand-600 hover:underline">View all</button>
        : (
            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                <select aria-label="Filter by job" value={jobId} onChange={(e) => setJobId(e.target.value)} className={filterClass}>
                    <option value="all">All jobs</option>
                    {myJobs.map(job => <option key={job.id} value={job.id}>{job.title}</option>)}
                </select>
                <select aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)} className={filterClass}>
                    {['All', ...APPLICATION_STATUSES].map(option => <option key={option} value={option}>{option === 'All' ? 'All statuses' : option}</option>)}
                </select>
            </div>
        ));

    return (
        <DashboardPanel title={limit ? 'Latest applicants' : 'Applicants'} subtitle="Applicants are notified when you change their status" action={action}>
            {visible.length > 0 ? (
                <ul className="divide-y divide-slate-100">
                    {visible.map((applicant) => (
                        <li key={`${applicant.applicantKey}-${applicant.jobId}`} className="px-5 py-4 sm:px-6 flex flex-col md:flex-row md:items-center gap-3 md:gap-6">
                            <div className="flex-1 min-w-0 flex items-center gap-4">
                                <span className="w-11 h-11 shrink-0 rounded-xl bg-brand-50 text-brand-600 font-black text-lg flex items-center justify-center uppercase">{(applicant.applicantName || '?')[0]}</span>
                                <div className="min-w-0">
                                    <h3 className="font-bold text-slate-900 truncate">{applicant.applicantName || 'Applicant'}</h3>
                                    <p className="text-sm text-slate-500">{applicant.title}</p>
                                    <p className="text-xs text-slate-500 mt-0.5">Applied {timeAgo(applicant.appliedAt).toLowerCase()}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <select
                                    aria-label={`Status for ${applicant.applicantName}`}
                                    value={applicant.status}
                                    onChange={(e) => setApplicationStatus(applicant.applicantKey, applicant.jobId, e.target.value)}
                                    className={`min-h-11 flex-1 md:flex-none px-3 rounded-xl text-sm font-bold ${STATUS_STYLES[applicant.status]}`}
                                >
                                    {APPLICATION_STATUSES.map(option => <option key={option} className="bg-white text-slate-900">{option}</option>)}
                                </select>
                                {applicant.applicantEmail && (
                                    <a href={`mailto:${applicant.applicantEmail}`} aria-label={`Email ${applicant.applicantName}`} className="w-11 h-11 shrink-0 rounded-xl border border-slate-200 text-slate-600 hover:text-brand-600 hover:border-brand-300 flex items-center justify-center transition-colors">
                                        <Mail className="w-5 h-5" />
                                    </a>
                                )}
                            </div>
                        </li>
                    ))}
                </ul>
            ) : myApplicants.length > 0 ? (
                <p className="px-6 py-12 text-center text-sm text-slate-500">No applicants match these filters.</p>
            ) : (
                <EmptyState icon={Users} title="No applicants yet" message="People who apply to your jobs will appear here for you to review." />
            )}
        </DashboardPanel>
    );
};

export default EmployerApplicants;

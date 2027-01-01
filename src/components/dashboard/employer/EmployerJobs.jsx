import { Briefcase } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useJobContext } from '../../../context/JobContext';
import ConfirmButton from '../common/ConfirmButton';
import DashboardPanel from '../common/DashboardPanel';
import EmptyState from '../common/EmptyState';

const actionClass = "min-h-11 px-3 rounded-xl text-sm font-bold text-brand-600 hover:bg-brand-50 transition-colors";

const EmployerJobs = ({ onViewApplicants }) => {
    const navigate = useNavigate();
    const { myJobs, myApplicants, updateJob, deleteJob } = useJobContext();

    return (
        <DashboardPanel title="My jobs" subtitle="Closed jobs are hidden from job seekers">
            {myJobs.length > 0 ? (
                <ul className="divide-y divide-slate-100">
                    {myJobs.map((job) => {
                        const applicantCount = myApplicants.filter(a => a.jobId === job.id).length;
                        return (
                            <li key={job.id} className="px-5 py-4 sm:px-6 flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-6">
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between lg:justify-start gap-3">
                                        <h3 className="font-bold text-slate-900 break-words min-w-0">{job.title}</h3>
                                        <span className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-bold ${job.isClosed ? 'bg-slate-100 text-slate-600' : 'bg-brand-100 text-brand-700'}`}>
                                            {job.isClosed ? 'Closed' : 'Open'}
                                        </span>
                                    </div>
                                    <p className="text-sm text-slate-500 mt-0.5">{job.location} · {job.type} · {job.salary}</p>
                                    <p className="text-xs text-slate-500 mt-1">Posted {job.postedAt.toLowerCase()}</p>
                                </div>
                                <div className="flex flex-wrap items-center gap-1 -ml-3 lg:ml-0">
                                    <button type="button" onClick={() => onViewApplicants(job.id)} className={actionClass}>
                                        {applicantCount} {applicantCount === 1 ? 'applicant' : 'applicants'}
                                    </button>
                                    <button type="button" onClick={() => navigate(`/employer/postjob?edit=${job.id}`)} className={actionClass}>Edit</button>
                                    <button type="button" onClick={() => updateJob(job.id, { isClosed: !job.isClosed })} className={actionClass}>{job.isClosed ? 'Reopen' : 'Close'}</button>
                                    <ConfirmButton label="Delete" question="Delete for good?" onConfirm={() => deleteJob(job.id)} />
                                </div>
                            </li>
                        );
                    })}
                </ul>
            ) : (
                <EmptyState icon={Briefcase} title="No jobs posted yet" message="Post your first job to start receiving applicants." actionLabel="Post a job" onAction={() => navigate('/employer/postjob')} />
            )}
        </DashboardPanel>
    );
};

export default EmployerJobs;

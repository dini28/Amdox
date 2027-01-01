import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useJobContext } from '../context/JobContext';
import { DashboardContainer } from '../components/dashboard/common/DashboardContainer';
import DashboardHeader from '../components/dashboard/common/DashboardHeader';
import DashboardTabs from '../components/dashboard/common/DashboardTabs';
import { Briefcase, Users } from 'lucide-react';
import JobCard from '../components/JobCard';
import JobSlideOver from '../components/JobSlideOver';
import CandidateCard from '../components/candidates/CandidateCard';
import { candidates } from '../data/mockData';

const SavedCandidatesGrid = ({ savedCandidates }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {savedCandidates.map((candidate) => (
                <CandidateCard key={candidate.id} candidate={candidate} />
            ))}
        </div>
    );
};

const TABS = [
    { id: 'seeker', label: 'Saved Jobs', icon: Briefcase },
    { id: 'employer', label: 'Saved Candidates', icon: Users }
];

const SavedItems = () => {
    const { user, jobs } = useJobContext();
    const navigate = useNavigate();

    // Open on the list that matches the user's role
    const [viewMode, setViewMode] = useState(user.role === 'employer' ? 'employer' : 'seeker');

    const [selectedJob, setSelectedJob] = useState(null);

    const savedJobsList = jobs.filter(job => user.savedJobs.includes(job.id));

    // Mock saved candidates (taking first 2 for demo)
    const savedCandidatesList = candidates.slice(0, 2);

    return (
        <DashboardContainer>
            <DashboardHeader
                title="Saved"
                highlight={viewMode === 'seeker' ? "Opportunities" : "Talent"}
                description={viewMode === 'seeker' ? "Review and apply to your bookmarked positions." : "Shortlisted candidates for your open roles."}
                tabs={<DashboardTabs tabs={TABS} active={viewMode} onChange={setViewMode} />}
            />

            <div>
                {viewMode === 'seeker' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {savedJobsList.length > 0 ? (
                            savedJobsList.map((job, index) => (
                                <JobCard key={job.id} job={job} index={index} viewMode="grid" onClick={setSelectedJob} />
                            ))
                        ) : (
                            <div className="col-span-full text-center py-20 bg-slate-50 rounded-[32px] border border-slate-100 border-dashed">
                                <p className="text-slate-400 font-medium">No saved jobs yet.</p>
                                <button onClick={() => navigate('/explorejobs')} className="mt-4 text-brand-600 font-bold hover:underline">Explore Jobs</button>
                            </div>
                        )}
                    </div>
                ) : (
                    <SavedCandidatesGrid savedCandidates={savedCandidatesList} />
                )}
            </div>

            <JobSlideOver
                job={selectedJob}
                isOpen={!!selectedJob}
                onClose={() => setSelectedJob(null)}
            />
        </DashboardContainer>
    );
};

export default SavedItems;

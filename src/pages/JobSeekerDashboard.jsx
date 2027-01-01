import { useState } from 'react';
import JobSlideOver from '../components/JobSlideOver';
import { DashboardContainer } from '../components/dashboard/common/DashboardContainer';
import RecentUpdates from '../components/dashboard/common/RecentUpdates';
import RecommendedJobs from '../components/dashboard/seeker/RecommendedJobs';
import SeekerApplications from '../components/dashboard/seeker/SeekerApplications';
import SeekerBrowse from '../components/dashboard/seeker/SeekerBrowse';
import SeekerHeader from '../components/dashboard/seeker/SeekerHeader';
import SeekerStats from '../components/dashboard/seeker/SeekerStats';
import { useTabParam } from '../hooks/useTabParam';

const JobSeekerDashboard = () => {
    const [activeTab, setActiveTab] = useTabParam(['overview', 'jobs', 'applications']);
    const [selectedJob, setSelectedJob] = useState(null);
    const showJobs = () => setActiveTab('jobs');
    const showApplications = () => setActiveTab('applications');

    return (
        <DashboardContainer>
            <SeekerHeader activeTab={activeTab} setActiveTab={setActiveTab} />

            {activeTab === 'overview' && (
                <>
                    <SeekerStats onViewApplications={showApplications} />
                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
                        <div className="xl:col-span-2 space-y-6 min-w-0">
                            <SeekerApplications limit={3} onJobClick={setSelectedJob} onFindJobs={showJobs} onViewAll={showApplications} />
                            <RecommendedJobs onJobClick={setSelectedJob} onViewAll={showJobs} />
                        </div>
                        <RecentUpdates />
                    </div>
                </>
            )}
            {activeTab === 'jobs' && <SeekerBrowse onJobClick={setSelectedJob} />}
            {activeTab === 'applications' && <SeekerApplications onJobClick={setSelectedJob} onFindJobs={showJobs} />}

            <JobSlideOver job={selectedJob} isOpen={!!selectedJob} onClose={() => setSelectedJob(null)} />
        </DashboardContainer>
    );
};

export default JobSeekerDashboard;

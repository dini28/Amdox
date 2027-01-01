import { useState } from 'react';
import { DashboardContainer } from '../components/dashboard/common/DashboardContainer';
import RecentUpdates from '../components/dashboard/common/RecentUpdates';
import EmployerApplicants from '../components/dashboard/employer/EmployerApplicants';
import EmployerHeader from '../components/dashboard/employer/EmployerHeader';
import EmployerJobs from '../components/dashboard/employer/EmployerJobs';
import EmployerStats from '../components/dashboard/employer/EmployerStats';
import SuggestedCandidates from '../components/dashboard/employer/SuggestedCandidates';
import { useTabParam } from '../hooks/useTabParam';

const EmployerDashboard = () => {
    const [activeTab, setActiveTab] = useTabParam(['overview', 'jobs', 'applicants']);
    const [applicantsJobId, setApplicantsJobId] = useState('all');

    const openTab = (tab) => {
        setApplicantsJobId('all');
        setActiveTab(tab);
    };
    const showApplicants = (jobId = 'all') => {
        setApplicantsJobId(jobId);
        setActiveTab('applicants');
    };

    return (
        <DashboardContainer>
            <EmployerHeader activeTab={activeTab} setActiveTab={openTab} />

            {activeTab === 'overview' && (
                <>
                    <EmployerStats onViewJobs={() => openTab('jobs')} onViewApplicants={() => showApplicants()} />
                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
                        <div className="xl:col-span-2 space-y-6 min-w-0">
                            <EmployerApplicants limit={4} onViewAll={() => showApplicants()} />
                            <EmployerJobs onViewApplicants={showApplicants} />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-1 gap-6 items-start">
                            <RecentUpdates />
                            <SuggestedCandidates />
                        </div>
                    </div>
                </>
            )}
            {activeTab === 'jobs' && <EmployerJobs onViewApplicants={showApplicants} />}
            {activeTab === 'applicants' && <EmployerApplicants initialJobId={applicantsJobId} />}
        </DashboardContainer>
    );
};

export default EmployerDashboard;

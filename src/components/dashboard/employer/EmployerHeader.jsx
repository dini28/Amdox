import { Briefcase, LayoutDashboard, Plus, Users } from 'lucide-react';
import { useJobContext } from '../../../context/JobContext';
import Button from '../../Button';
import DashboardHeader from '../common/DashboardHeader';
import DashboardTabs from '../common/DashboardTabs';

const EmployerHeader = ({ activeTab, setActiveTab }) => {
    const { myJobs, myApplicants } = useJobContext();
    const tabs = [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard },
        { id: 'jobs', label: 'Jobs', icon: Briefcase, count: myJobs.length },
        { id: 'applicants', label: 'Applicants', icon: Users, count: myApplicants.length }
    ];

    return (
        <DashboardHeader
            title="Employer"
            highlight="Hub"
            description="Manage your jobs and the people who apply."
            tabs={<DashboardTabs tabs={tabs} active={activeTab} onChange={setActiveTab} />}
        >
            <Button to="/employer/postjob" icon={Plus} iconPosition="left" className="w-full sm:w-auto min-h-11">Post a job</Button>
        </DashboardHeader>
    );
};

export default EmployerHeader;

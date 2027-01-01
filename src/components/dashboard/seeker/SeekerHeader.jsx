import { FileText, LayoutDashboard, Search } from 'lucide-react';
import { useJobContext } from '../../../context/JobContext';
import DashboardHeader from '../common/DashboardHeader';
import DashboardTabs from '../common/DashboardTabs';

const SeekerHeader = ({ activeTab, setActiveTab }) => {
    const { user } = useJobContext();
    const tabs = [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard },
        { id: 'jobs', label: 'Find jobs', icon: Search },
        { id: 'applications', label: 'Applications', icon: FileText, count: user.applications.length }
    ];

    return (
        <DashboardHeader
            title="Welcome,"
            highlight={user.name.split(' ')[0]}
            description="Your job search at a glance."
            tabs={<DashboardTabs tabs={tabs} active={activeTab} onChange={setActiveTab} />}
        />
    );
};

export default SeekerHeader;

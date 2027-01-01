import { MessageSquare, Bell } from 'lucide-react';
import DashboardHeader from '../common/DashboardHeader';
import DashboardTabs from '../common/DashboardTabs';

const TABS = [
    { id: 'messages', label: 'Inbox', icon: MessageSquare },
    { id: 'notifications', label: 'Alerts', icon: Bell }
];

const EmployerMessagesHeader = ({ activeTab, setActiveTab }) => (
    <DashboardHeader
        title="Talent"
        highlight="Relay"
        description="Your conversations with candidates, and account updates."
        tabs={<DashboardTabs tabs={TABS} active={activeTab} onChange={setActiveTab} />}
    />
);

export default EmployerMessagesHeader;

import { MessageSquare, Bell } from 'lucide-react';
import DashboardHeader from '../common/DashboardHeader';
import DashboardTabs from '../common/DashboardTabs';

const TABS = [
    { id: 'messages', label: 'Messages', icon: MessageSquare },
    { id: 'notifications', label: 'Notifications', icon: Bell }
];

const SeekerMessagesHeader = ({ activeTab, setActiveTab }) => (
    <DashboardHeader
        title="Communication"
        highlight="Hub"
        description="Your conversations with employers, and account updates."
        tabs={<DashboardTabs tabs={TABS} active={activeTab} onChange={setActiveTab} />}
    />
);

export default SeekerMessagesHeader;

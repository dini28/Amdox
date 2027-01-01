import { LayoutGrid, LayoutList } from 'lucide-react';
import DashboardHeader from '../common/DashboardHeader';
import DashboardTabs from '../common/DashboardTabs';

const VIEWS = [
    { id: 'grid', label: 'Grid', icon: LayoutGrid },
    { id: 'list', label: 'List', icon: LayoutList }
];

const ExploreHeader = ({ viewMode, setViewMode }) => (
    <DashboardHeader title="Explore" highlight="Positions" description="Search and filter open roles.">
        {/* Both views look the same on a phone, so the switch starts at tablet size */}
        <div className="hidden md:block">
            <DashboardTabs tabs={VIEWS} active={viewMode} onChange={setViewMode} />
        </div>
    </DashboardHeader>
);

export default ExploreHeader;

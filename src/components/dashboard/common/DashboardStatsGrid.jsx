import DashboardStat from '../DashboardStat';

const DashboardStatsGrid = ({ stats }) => (
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 lg:gap-4">
        {stats.map((stat) => <DashboardStat key={stat.label} {...stat} />)}
    </div>
);

export default DashboardStatsGrid;

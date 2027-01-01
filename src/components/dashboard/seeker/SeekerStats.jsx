import { Bell, Bookmark, CalendarCheck, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useJobContext } from '../../../context/JobContext';
import DashboardStatsGrid from '../common/DashboardStatsGrid';

const SeekerStats = ({ onViewApplications }) => {
    const navigate = useNavigate();
    const { user, notifications } = useJobContext();
    const countStatus = (...statuses) => user.applications.filter(a => statuses.includes(a.status)).length;

    return (
        <DashboardStatsGrid stats={[
            { label: 'Applications', value: user.applications.length, subtext: `${countStatus('In review')} in review`, icon: FileText, onClick: onViewApplications },
            { label: 'Interviews', value: countStatus('Interview'), subtext: `${countStatus('Offer')} offers`, icon: CalendarCheck, onClick: onViewApplications },
            { label: 'Saved jobs', value: user.savedJobs.length, subtext: 'Ready to apply', icon: Bookmark, onClick: () => navigate('/saved') },
            { label: 'New updates', value: notifications.filter(n => !n.read).length, subtext: 'Unread', icon: Bell, onClick: () => navigate('/messages/seeker?tab=notifications') }
        ]} />
    );
};

export default SeekerStats;

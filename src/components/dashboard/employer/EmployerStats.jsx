import { Briefcase, CalendarCheck, Inbox, Users } from 'lucide-react';
import { useJobContext } from '../../../context/JobContext';
import DashboardStatsGrid from '../common/DashboardStatsGrid';

const EmployerStats = ({ onViewJobs, onViewApplicants }) => {
    const { myJobs, myApplicants } = useJobContext();
    const countStatus = (status) => myApplicants.filter(a => a.status === status).length;
    const openJobs = myJobs.filter(job => !job.isClosed).length;

    return (
        <DashboardStatsGrid stats={[
            { label: 'Open jobs', value: openJobs, subtext: `${myJobs.length - openJobs} closed`, icon: Briefcase, onClick: onViewJobs },
            { label: 'Applicants', value: myApplicants.length, subtext: 'Across all jobs', icon: Users, onClick: onViewApplicants },
            { label: 'To review', value: countStatus('Submitted'), subtext: 'Not looked at yet', icon: Inbox, onClick: onViewApplicants },
            { label: 'Interviews', value: countStatus('Interview'), subtext: `${countStatus('Offer')} offers`, icon: CalendarCheck, onClick: onViewApplicants }
        ]} />
    );
};

export default EmployerStats;

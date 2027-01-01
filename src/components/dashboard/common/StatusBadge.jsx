import { STATUS_STYLES } from '../../../utils/applicationStatus';

const StatusBadge = ({ status }) => (
    <span className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-bold ${STATUS_STYLES[status]}`}>{status}</span>
);

export default StatusBadge;

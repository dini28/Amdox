import { Link } from 'react-router-dom';
import { candidates } from '../../../data/mockData';
import DashboardPanel from '../common/DashboardPanel';

const SuggestedCandidates = () => (
    <DashboardPanel
        title="Talent pool"
        subtitle="Sample candidates"
        action={<Link to="/candidates" className="min-h-11 flex items-center text-sm font-bold text-brand-600 hover:underline">Browse</Link>}
    >
        <ul className="divide-y divide-slate-100">
            {candidates.slice(0, 3).map((candidate) => (
                <li key={candidate.id} className="px-5 py-4 sm:px-6 flex items-center gap-4">
                    <img src={candidate.avatar} alt="" className="w-11 h-11 shrink-0 rounded-xl object-cover" />
                    <div className="min-w-0">
                        <h3 className="font-bold text-slate-900">{candidate.name}</h3>
                        <p className="text-sm text-slate-500">{candidate.headline}</p>
                    </div>
                </li>
            ))}
        </ul>
    </DashboardPanel>
);

export default SuggestedCandidates;

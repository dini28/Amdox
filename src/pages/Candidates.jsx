import { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { DashboardContainer } from '../components/dashboard/common/DashboardContainer';
import DashboardHeader from '../components/dashboard/common/DashboardHeader';
import { candidates } from '../data/mockData';
import CandidateCard from '../components/candidates/CandidateCard';
import CandidateSlideOver from '../components/candidates/CandidateSlideOver';

const Candidates = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCandidate, setSelectedCandidate] = useState(null);

    const filteredCandidates = candidates.filter(c =>
        [c.name, c.headline, ...c.skills].some(text => text.toLowerCase().includes(searchTerm.trim().toLowerCase()))
    );

    return (
        <DashboardContainer>
            <DashboardHeader
                title="Talent Discovery"
                highlight="Pool"
                description="Identify and recruit top-tier operatives."
            />

            <div className="space-y-6">
                {/* Search & Filter Bar */}
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative group">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-brand-600 transition-colors" />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="SEARCH BY SKILL, ROLE, OR NAME..."
                            className="w-full pl-16 pr-6 py-4 bg-white border border-slate-200 rounded-2xl text-sm font-bold placeholder:text-slate-300 outline-none focus:ring-4 focus:ring-brand-600/10 focus:border-brand-600 transition-all uppercase tracking-wide"
                        />
                    </div>
                    <button className="px-8 py-4 bg-white border border-slate-200 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-brand-600 hover:border-brand-200 transition-all flex items-center justify-center gap-2 shadow-sm">
                        <Filter className="w-4 h-4" /> Filters
                    </button>
                </div>

                {/* Candidate Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredCandidates.map((candidate) => (
                        <CandidateCard
                            key={candidate.id}
                            candidate={candidate}
                            onClick={() => setSelectedCandidate(candidate)}
                        />
                    ))}
                </div>
            </div>

            <CandidateSlideOver
                candidate={selectedCandidate}
                isOpen={!!selectedCandidate}
                onClose={() => setSelectedCandidate(null)}
            />
        </DashboardContainer>
    );
};

export default Candidates;

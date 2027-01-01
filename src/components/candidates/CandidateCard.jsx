import { CheckCircle2, MapPin, Download, MessageSquare, UserPlus } from 'lucide-react';

const CandidateCard = ({ candidate, onClick }) => {
    return (
        <div
            onClick={onClick}
            className="bg-white rounded-[32px] p-6 border border-slate-200 shadow-sm hover:border-brand-200 hover:shadow-lg hover:shadow-brand-900/5 transition-all group relative overflow-hidden cursor-pointer"
        >
            <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-bl-[32px] -mr-4 -mt-4 transition-colors group-hover:bg-brand-50"></div>

            <div className="relative mb-6">
                <div className="flex items-center gap-4">
                    <div className="relative">
                        <img
                            src={candidate.avatar}
                            alt={candidate.name}
                            className="w-16 h-16 rounded-2xl object-cover border-2 border-white shadow-sm"
                        />
                        <div className="absolute -bottom-1 -right-1 p-1 bg-white rounded-full">
                            <CheckCircle2 className="w-4 h-4 text-brand-600 fill-brand-600" />
                        </div>
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-900 text-lg group-hover:text-brand-600 transition-colors">{candidate.name}</h3>
                        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wide">
                            <MapPin className="w-3 h-3" /> {candidate.location}
                        </div>
                    </div>
                </div>
            </div>

            <div className="space-y-4 mb-6">
                <div>
                    <p className="text-xs font-bold text-slate-900 mb-1">{candidate.headline}</p>
                    <p className="text-[10px] font-bold text-brand-600 uppercase tracking-widest">{candidate.status}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                    {candidate.skills.slice(0, 3).map(skill => (
                        <span key={skill} className="px-2 py-1 bg-slate-50 text-slate-600 text-[10px] font-bold rounded-lg uppercase tracking-wide border border-slate-100">
                            {skill}
                        </span>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-6 border-t border-slate-100">
                <button className="flex flex-col items-center justify-center gap-1 p-2 rounded-xl hover:bg-slate-50 text-slate-400 hover:text-brand-600 transition-colors">
                    <Download className="w-4 h-4" />
                    <span className="text-[9px] font-bold uppercase tracking-widest">Resume</span>
                </button>
                <button className="flex flex-col items-center justify-center gap-1 p-2 rounded-xl hover:bg-slate-50 text-slate-400 hover:text-brand-600 transition-colors">
                    <MessageSquare className="w-4 h-4" />
                    <span className="text-[9px] font-bold uppercase tracking-widest">Chat</span>
                </button>
                <button className="flex flex-col items-center justify-center gap-1 p-2 rounded-xl hover:bg-brand-50 text-slate-400 hover:text-brand-600 transition-colors">
                    <UserPlus className="w-4 h-4" />
                    <span className="text-[9px] font-bold uppercase tracking-widest">Hire</span>
                </button>
            </div>
        </div>
    );
};

export default CandidateCard;

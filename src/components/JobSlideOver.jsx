import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Briefcase, Clock, DollarSign, Share2, Bookmark, ShieldCheck, ArrowRight } from 'lucide-react';
import { cn } from '../utils/cn';
import { useAuth } from '../context/AuthContext';
import { useJobContext } from '../context/JobContext';
import Button from './Button';

const DetailItem = ({ icon: Icon, label, value }) => (
    <div className="p-6 bg-slate-50/50 border border-slate-100/50 flex flex-col gap-3 group hover:bg-brand-50/30 transition-all rounded-2xl">
        <div className="flex items-center gap-2">
            <Icon className="w-3.5 h-3.5 text-slate-400 group-hover:text-brand-600 transition-all" />
            <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400 group-hover:text-brand-600 transition-all">{label}</span>
        </div>
        <p className="text-sm font-black uppercase tracking-tight text-slate-900 leading-none">{value}</p>
    </div>
);

const JobSlideOver = ({ job, isOpen, onClose }) => {
    const { isAuthenticated } = useAuth();
    const { user, applyToJob, toggleSavedJob } = useJobContext();
    const navigate = useNavigate();
    const location = useLocation();

    if (!job) return null;

    const isEmployer = user.role === 'employer';
    const isApplied = user.appliedJobs.includes(job.id);
    const isSaved = user.savedJobs.includes(job.id);
    const requirements = job.requirements?.length ? job.requirements : [`Experience: ${job.experience}`, ...(job.skills || [])];

    // Guests are sent to login and brought back to this page
    const withAccount = (action) => () => {
        if (isAuthenticated) action(job.id);
        else navigate('/login', { state: { from: location.pathname } });
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] overflow-hidden">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
                        onClick={onClose}
                    />

                    <div className="absolute inset-y-0 right-0 max-w-2xl w-full flex">
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 30, stiffness: 300, mass: 0.8 }}
                            className="relative w-full bg-white border-l border-slate-200 shadow-2xl flex flex-col"
                        >
                            {/* Header Section */}
                            <div className="p-8 sm:p-12 border-b border-slate-100 bg-slate-50/30">
                                <div className="flex items-start justify-between gap-8 mb-12">
                                    <div className="w-20 h-20 bg-white border border-slate-200 rounded-[28px] flex items-center justify-center shrink-0 shadow-sm">
                                        <span className="text-slate-900 font-black text-3xl uppercase tracking-tighter">
                                            {job.company?.[0]}
                                        </span>
                                    </div>
                                    <div className="flex gap-4">
                                        <Button
                                            onClick={withAccount(toggleSavedJob)}
                                            aria-label={isSaved ? 'Remove from saved jobs' : 'Save job'}
                                            variant="outline"
                                            className={cn(
                                                "p-3 rounded-2xl shadow-sm h-auto",
                                                isSaved ? "text-brand-600 border-brand-600" : "text-slate-400 hover:text-brand-600 hover:border-brand-600"
                                            )}
                                        >
                                            <Bookmark className={cn("w-5 h-5", isSaved && "fill-current")} />
                                        </Button>
                                        <Button
                                            variant="outline"
                                            className="p-3 rounded-2xl shadow-sm text-slate-400 hover:text-brand-600 hover:border-brand-600 h-auto"
                                        >
                                            <Share2 className="w-5 h-5" />
                                        </Button>
                                        <Button
                                            onClick={onClose}
                                            variant="primary"
                                            className="p-3 rounded-2xl shadow-lg shadow-brand-600/20 h-auto"
                                        >
                                            <X className="w-6 h-6" />
                                        </Button>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{job.company}</span>
                                        {job.verified && <div className="p-1 bg-brand-50 rounded-full"><ShieldCheck className="w-3.5 h-3.5 text-brand-600" /></div>}
                                    </div>
                                    <h2 className="text-5xl font-black uppercase tracking-tight leading-[1.1] text-slate-900">
                                        {job.title}
                                    </h2>
                                </div>
                            </div>

                            {/* Content Section */}
                            <div className="flex-1 overflow-y-auto p-8 sm:p-12 space-y-16">
                                {/* Core Metrics */}
                                <div className="grid grid-cols-2 gap-4">
                                    <DetailItem icon={MapPin} label="Location" value={job.location} />
                                    <DetailItem icon={Briefcase} label="Type" value={job.type} />
                                    <DetailItem icon={DollarSign} label="Package" value={job.salary} />
                                    <DetailItem icon={Clock} label="Posted" value={job.postedAt} />
                                </div>

                                {/* Description */}
                                <div className="space-y-8">
                                    <div className="flex items-center gap-4">
                                        <div className="h-px flex-1 bg-slate-100" />
                                        <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">About the role</h3>
                                        <div className="h-px flex-1 bg-slate-100" />
                                    </div>
                                    <p className="text-lg font-medium text-slate-600 leading-relaxed whitespace-pre-line">{job.description}</p>
                                </div>

                                {/* Key Tasks */}
                                <div className="space-y-8">
                                    <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-4">
                                        Requirements
                                        <div className="flex-1 h-px bg-slate-100" />
                                    </h3>
                                    <div className="grid grid-cols-1 gap-6">
                                        {requirements.map((req, i) => (
                                            <div key={i} className="flex items-center gap-6 group">
                                                <div className="w-10 h-10 bg-brand-50 rounded-xl flex items-center justify-center font-black text-[11px] text-brand-600 group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                                                    {i + 1}
                                                </div>
                                                <span className="text-sm font-bold text-slate-900 uppercase tracking-tight">{req}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Action Footer */}
                            <div className="p-8 sm:p-12 border-t border-slate-100 bg-slate-50/50">
                                <Button
                                    onClick={withAccount(applyToJob)}
                                    size="xl"
                                    fullWidth
                                    variant="primary"
                                    disabled={isApplied || isEmployer || job.isClosed}
                                    className={cn(
                                        "py-7 text-xl shadow-xl h-auto",
                                        isApplied || isEmployer || job.isClosed ? "bg-slate-300 pointer-events-none border-none text-white/80" : "shadow-brand-600/30"
                                    )}
                                    icon={!isApplied && !isEmployer && !job.isClosed ? ArrowRight : undefined}
                                >
                                    {isEmployer ? 'Job Seekers Only' : isApplied ? 'Application Sent' : job.isClosed ? 'No Longer Accepting' : 'Apply Now'}
                                </Button>
                                <p className="text-center mt-6 text-[10px] font-bold uppercase tracking-widest text-slate-300">
                                    Secure Connection / Status Verified / Protocol 2.4
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default JobSlideOver;

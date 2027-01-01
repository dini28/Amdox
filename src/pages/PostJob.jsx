import { useState } from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { useJobContext } from '../context/JobContext';
import { DashboardContainer } from '../components/dashboard/common/DashboardContainer';
import DashboardHeader from '../components/dashboard/common/DashboardHeader';
import { Briefcase, DollarSign, MapPin, CheckCircle2, Plus, X } from 'lucide-react';

const toThousands = (amount) => `$${Math.round(Number(amount) / 100) / 10}k`;

// Jobs posted before salaries were stored as numbers only have "$70k - $90k"
const salaryParts = (job) => (job.salary.match(/[\d.]+/g) || []).map(amount => String(Number(amount) * 1000));

const toFormData = (job) => {
    const [min, max] = salaryParts(job);
    return {
        title: job.title,
        type: job.type,
        location: job.location,
        salaryMin: job.salaryMin ?? min,
        salaryMax: job.salaryMax ?? max,
        experience: job.experience,
        description: job.description,
        requirements: job.requirements?.length ? job.requirements : ['']
    };
};

const EMPTY_JOB = {
    title: '',
    type: 'Full-time',
    location: 'Remote',
    salaryMin: '',
    salaryMax: '',
    experience: 'Mid-Level',
    description: '',
    requirements: ['']
};

// /employer/postjob creates a job, /employer/postjob?edit=<id> edits one
const PostJob = () => {
    const [searchParams] = useSearchParams();
    const { myJobs } = useJobContext();
    const editId = searchParams.get('edit');
    const job = myJobs.find(j => j.id === editId);

    if (editId && !job) return <Navigate to="/dashboard/employer?tab=jobs" replace />;
    return <JobForm key={editId ?? 'new'} job={job} />;
};

const JobForm = ({ job }) => {
    const navigate = useNavigate();
    const { user, postJob, updateJob } = useJobContext();
    const [jobData, setJobData] = useState(() => (job ? toFormData(job) : EMPTY_JOB));

    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setJobData(prev => ({ ...prev, [name]: value }));
    };

    const handleArrayChange = (index, field, value) => {
        const newArray = [...jobData[field]];
        newArray[index] = value;
        setJobData(prev => ({ ...prev, [field]: newArray }));
    };

    const addArrayItem = (field) => {
        setJobData(prev => ({ ...prev, [field]: [...prev[field], ''] }));
    };

    const removeArrayItem = (index, field) => {
        setJobData(prev => ({
            ...prev,
            [field]: prev[field].filter((_, i) => i !== index)
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (Number(jobData.salaryMin) > Number(jobData.salaryMax)) {
            setError('Minimum salary cannot be higher than the maximum.');
            return;
        }

        const details = {
            title: jobData.title.trim(),
            location: jobData.location.trim(),
            type: jobData.type,
            salary: `${toThousands(jobData.salaryMin)} - ${toThousands(jobData.salaryMax)}`,
            salaryMin: jobData.salaryMin,
            salaryMax: jobData.salaryMax,
            experience: jobData.experience,
            description: jobData.description.trim(),
            requirements: jobData.requirements.map(r => r.trim()).filter(Boolean)
        };
        if (job) updateJob(job.id, details);
        else postJob({ ...details, company: user.companyName || user.name });
        navigate('/dashboard/employer?tab=jobs');
    };

    return (
        <DashboardContainer>
            <DashboardHeader
                title={job ? 'Edit' : 'Post a'}
                highlight={job ? 'Position' : 'New Position'}
                description={job ? 'Changes are visible to job seekers right away.' : 'Find your next star employee.'}
                badges={[{ text: 'Recruitment Protocol', highlight: true }]}
            />

            <div className="max-w-4xl mx-auto">
                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Basic Info Section */}
                    <div className="bg-white rounded-3xl p-5 sm:p-8 border border-slate-200 shadow-sm">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                                <Briefcase className="w-5 h-5 text-slate-500" />
                            </div>
                            <div>
                                <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">Role Details</h3>
                                <p className="text-xs text-slate-500 font-medium">Core information about the position</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="md:col-span-2">
                                <label className="block text-xs font-bold text-slate-900 uppercase tracking-wide mb-2">Job Title</label>
                                <input
                                    type="text"
                                    name="title"
                                    value={jobData.title}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-600/20 focus:border-brand-600 transition-all placeholder:text-slate-400"
                                    placeholder="e.g. Senior Frontend Engineer"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-900 uppercase tracking-wide mb-2">Employment Type</label>
                                <select
                                    name="type"
                                    value={jobData.type}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-600/20 focus:border-brand-600 transition-all text-slate-600"
                                >
                                    <option>Full-time</option>
                                    <option>Part-time</option>
                                    <option>Contract</option>
                                    <option>Freelance</option>
                                    <option>Internship</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-900 uppercase tracking-wide mb-2">Experience Level</label>
                                <select
                                    name="experience"
                                    value={jobData.experience}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-600/20 focus:border-brand-600 transition-all text-slate-600"
                                >
                                    <option>Entry Level</option>
                                    <option>Mid-Level</option>
                                    <option>Senior</option>
                                    <option>Lead</option>
                                    <option>Executive</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Logistics Section */}
                    <div className="bg-white rounded-3xl p-5 sm:p-8 border border-slate-200 shadow-sm">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                                <MapPin className="w-5 h-5 text-slate-500" />
                            </div>
                            <div>
                                <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">Logistics</h3>
                                <p className="text-xs text-slate-500 font-medium">Location and compensation</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="md:col-span-2">
                                <label className="block text-xs font-bold text-slate-900 uppercase tracking-wide mb-2">Location</label>
                                <input
                                    type="text"
                                    name="location"
                                    value={jobData.location}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-600/20 focus:border-brand-600 transition-all placeholder:text-slate-400"
                                    placeholder="e.g. Remote, San Francisco, CA"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-900 uppercase tracking-wide mb-2">Min Salary (Annual)</label>
                                <div className="relative">
                                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    <input
                                        type="number"
                                        min="1000"
                                        name="salaryMin"
                                        value={jobData.salaryMin}
                                        onChange={handleChange}
                                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-600/20 focus:border-brand-600 transition-all placeholder:text-slate-400"
                                        placeholder="80000"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-900 uppercase tracking-wide mb-2">Max Salary (Annual)</label>
                                <div className="relative">
                                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    <input
                                        type="number"
                                        min="1000"
                                        name="salaryMax"
                                        value={jobData.salaryMax}
                                        onChange={handleChange}
                                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-600/20 focus:border-brand-600 transition-all placeholder:text-slate-400"
                                        placeholder="120000"
                                        required
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Description Section */}
                    <div className="bg-white rounded-3xl p-5 sm:p-8 border border-slate-200 shadow-sm">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                                <CheckCircle2 className="w-5 h-5 text-slate-500" />
                            </div>
                            <div>
                                <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">Job Specs</h3>
                                <p className="text-xs text-slate-500 font-medium">Detailed description and requirements</p>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-xs font-bold text-slate-900 uppercase tracking-wide mb-2">Description</label>
                                <textarea
                                    name="description"
                                    value={jobData.description}
                                    onChange={handleChange}
                                    rows={5}
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-600/20 focus:border-brand-600 transition-all placeholder:text-slate-400 resize-none"
                                    placeholder="Describe the role responsibilities and team culture..."
                                    required
                                />
                            </div>

                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <label className="block text-xs font-bold text-slate-900 uppercase tracking-wide">Key Requirements</label>
                                    <button
                                        type="button"
                                        onClick={() => addArrayItem('requirements')}
                                        className="text-[10px] font-bold text-brand-600 hover:text-brand-700 uppercase tracking-widest flex items-center gap-1"
                                    >
                                        <Plus className="w-3 h-3" /> Add Item
                                    </button>
                                </div>
                                <div className="space-y-3">
                                    {jobData.requirements.map((req, index) => (
                                        <div key={index} className="flex gap-2">
                                            <input
                                                type="text"
                                                value={req}
                                                onChange={(e) => handleArrayChange(index, 'requirements', e.target.value)}
                                                className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-600/20 focus:border-brand-600 transition-all placeholder:text-slate-400"
                                                placeholder="e.g. 5+ years of React experience"
                                            />
                                            {jobData.requirements.length > 1 && (
                                                <button
                                                    type="button"
                                                    onClick={() => removeArrayItem(index, 'requirements')}
                                                    className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                                                >
                                                    <X className="w-5 h-5" />
                                                </button>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-end gap-4 pt-4">
                        {error && <p role="alert" className="text-sm font-bold text-red-600">{error}</p>}
                        <button
                            type="submit"
                            className={`
                                px-10 py-4 bg-primary text-white rounded-xl text-sm font-bold uppercase tracking-widest shadow-lg shadow-brand-600/20 hover:bg-primary-strong hover:shadow-brand-600/30 transition-all transform hover:-translate-y-0.5
                            `}
                        >
                            {job ? 'Save Changes' : 'Publish Position'}
                        </button>
                    </div>
                </form>
            </div>
        </DashboardContainer>
    );
};

export default PostJob;

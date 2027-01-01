import { matchesSalaryRange } from './salary';
import { parseAge } from './time';

const DAY = 24 * 60 * 60 * 1000;
const MAX_AGE = { 'Past 24 Hours': DAY, 'Past Week': 7 * DAY, 'Past Month': 30 * DAY };

export const createEmptyFilters = () => ({
    type: [],
    level: [],
    locationType: [],
    datePosted: [],
    salaryRange: [0, 200]
});

// Maps "3+ years", "Mid-Level", "Lead"... onto the levels offered in the sidebar
const getLevel = (experience = '') => {
    const text = experience.toLowerCase();
    if (/executive|director/.test(text)) return 'Director';
    if (/senior|lead/.test(text)) return 'Senior';
    if (/mid/.test(text)) return 'Mid Level';
    const years = parseInt(text, 10);
    if (Number.isNaN(years) || years < 2) return 'Entry Level';
    if (years < 5) return 'Mid Level';
    return years < 10 ? 'Senior' : 'Director';
};

const getLocationType = (location = '') => {
    if (/hybrid/i.test(location)) return 'Hybrid';
    return /remote/i.test(location) ? 'Remote' : 'Onsite';
};

const allows = (selected, value) => selected.length === 0 || selected.includes(value);

export const filterJobs = (jobs, searchTerm, filters) => {
    const query = searchTerm.trim().toLowerCase();

    return jobs.filter(job => {
        const searchable = [job.title, job.company, ...(job.skills || [])];
        return searchable.some(text => text.toLowerCase().includes(query))
            && allows(filters.type, job.type)
            && allows(filters.level, getLevel(job.experience))
            && allows(filters.locationType, getLocationType(job.location))
            && (filters.datePosted.length === 0 || filters.datePosted.some(period => parseAge(job.postedAt) <= MAX_AGE[period]))
            && matchesSalaryRange(job.salary, filters.salaryRange);
    });
};

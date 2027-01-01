// Fictional accounts for trying the app. example.com addresses never reach a real inbox.
export const DEMO_ACCOUNTS = [
    {
        email: 'demo.seeker@example.com',
        role: 'seeker',
        name: 'Alex Demo',
        headline: 'Frontend Developer',
        location: 'Remote',
        bio: 'Demo job seeker with four years of experience building React apps.'
    },
    {
        email: 'demo.employer@example.com',
        role: 'employer',
        name: 'Jamie Demo',
        companyName: 'Demo Company',
        headquarters: 'Austin, TX',
        website: 'example.com',
        description: 'A fictional company for trying out the employer tools.'
    }
];

export const findDemoAccount = (email) => DEMO_ACCOUNTS.find(account => account.email === email.trim().toLowerCase());

const [SEEKER, EMPLOYER] = DEMO_ACCOUNTS;
export const DEMO_EMPLOYER_KEY = `employer:${EMPLOYER.email}`;

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

// Jobs and activity for both accounts, dated relative to now
export const createDemoData = (now = Date.now()) => {
    const jobs = [
        {
            id: 'demo-react-developer',
            title: 'React Developer',
            location: 'Remote',
            type: 'Full-time',
            salary: '$95k - $125k',
            salaryMin: '95000',
            salaryMax: '125000',
            experience: 'Mid-Level',
            description: 'Build and maintain the customer dashboard with a small product team.',
            requirements: ['3+ years with React', 'Comfortable with REST APIs'],
            createdAt: now - 3 * DAY
        },
        {
            id: 'demo-ux-designer',
            title: 'UX Designer',
            location: 'Hybrid, Austin, TX',
            type: 'Contract',
            salary: '$80k - $100k',
            salaryMin: '80000',
            salaryMax: '100000',
            experience: 'Mid-Level',
            description: 'Design and test new flows for our mobile and web apps.',
            requirements: ['A portfolio of shipped work', 'Experience running user interviews'],
            createdAt: now - 5 * DAY
        },
        {
            id: 'demo-support-specialist',
            title: 'Support Specialist',
            location: 'Remote',
            type: 'Part-time',
            salary: '$40k - $50k',
            salaryMin: '40000',
            salaryMax: '50000',
            experience: 'Entry Level',
            description: 'Help customers by email and chat.',
            requirements: ['Clear written English'],
            createdAt: now - 12 * DAY,
            isClosed: true
        }
    ].map(job => ({ ...job, company: EMPLOYER.companyName, postedBy: DEMO_EMPLOYER_KEY, applicants: 0 }));

    const application = (person, jobId, status, age) => {
        const { title, company, location } = jobs.find(job => job.id === jobId);
        return { jobId, title, company, location, status, appliedAt: now - age, applicantName: person.name, applicantEmail: person.email };
    };
    const notification = (id, type, title, message, age, read = false) => ({ id, type, title, message, createdAt: now - age, read });
    const applicant = (name, email, jobId, status, age) => ({
        [`seeker:${email}`]: { applications: [application({ name, email }, jobId, status, age)], savedJobs: [], notifications: [] }
    });

    const activity = {
        [`seeker:${SEEKER.email}`]: {
            applications: [
                application(SEEKER, 'demo-ux-designer', 'Submitted', 5 * HOUR),
                application(SEEKER, 'demo-react-developer', 'Interview', 2 * DAY)
            ],
            savedJobs: [1, 2], // ids from mockData.js
            notifications: [
                notification('demo-s1', 'info', 'Application update', 'React Developer at Demo Company: Interview.', 2 * HOUR),
                notification('demo-s2', 'success', 'Application sent', 'You applied for UX Designer at Demo Company.', 5 * HOUR),
                notification('demo-s3', 'success', 'Application sent', 'You applied for React Developer at Demo Company.', 2 * DAY, true)
            ]
        },
        [DEMO_EMPLOYER_KEY]: {
            applications: [],
            savedJobs: [],
            notifications: [
                notification('demo-e1', 'success', 'Job published', 'React Developer is now visible to job seekers.', 3 * DAY),
                notification('demo-e2', 'success', 'Job published', 'UX Designer is now visible to job seekers.', 5 * DAY, true)
            ]
        },
        ...applicant('Sam Sample', 'sam.sample@example.com', 'demo-react-developer', 'In review', 1 * DAY),
        ...applicant('Robin Sample', 'robin.sample@example.com', 'demo-react-developer', 'Submitted', 3 * HOUR),
        ...applicant('Casey Sample', 'casey.sample@example.com', 'demo-ux-designer', 'Offer', 4 * DAY)
    };

    return { jobs, activity };
};

import { createContext, useContext, useState, useEffect } from 'react';
import { jobs as sampleJobs, userProfile as sampleProfile } from '../data/mockData';
import { createDemoData, DEMO_EMPLOYER_KEY } from '../data/demoData';
import { useStoredState } from '../hooks/useStoredState';
import { timeAgo } from '../utils/time';
import { useAuth } from './AuthContext';

const JobContext = createContext(undefined);

const createActivity = () => ({
    applications: [], // { jobId, title, company, location, appliedAt, status, applicantName, applicantEmail }
    savedJobs: [],
    notifications: [{
        id: 'welcome',
        type: 'info',
        title: 'Welcome to Amdox',
        message: 'Updates about your activity will appear here.',
        createdAt: Date.now(),
        read: false
    }]
});

const createNotification = (type, title, message) => ({
    id: crypto.randomUUID?.() ?? String(Date.now()),
    type,
    title,
    message,
    createdAt: Date.now(),
    read: false
});

export const JobProvider = ({ children }) => {
    const { user: authUser } = useAuth();
    const [postedJobs, setPostedJobs] = useStoredState('amdox_posted_jobs', []);
    // Applications, saved jobs and notifications, kept separately for each account
    const [activityByAccount, setActivityByAccount] = useStoredState('amdox_activity', {});

    const accountKey = authUser ? `${authUser.role}:${authUser.email.toLowerCase()}` : null;
    const activity = (accountKey && activityByAccount[accountKey])
        || { ...createActivity(), notifications: accountKey ? createActivity().notifications : [] };

    const updateAccount = (key, change) => {
        if (!key) return;
        setActivityByAccount(prev => {
            const current = prev[key] || createActivity();
            return { ...prev, [key]: { ...current, ...change(current) } };
        });
    };
    const updateActivity = (change) => updateAccount(accountKey, change);

    const allJobs = [
        ...postedJobs.map(job => ({ ...job, postedAt: timeAgo(job.createdAt) })),
        ...sampleJobs
    ];
    const jobs = allJobs.filter(job => !job.isClosed);

    // The signed-in employer's own jobs, and everyone who applied to them
    const myJobs = allJobs.filter(job => accountKey && job.postedBy === accountKey);
    const myApplicants = Object.entries(activityByAccount)
        .flatMap(([applicantKey, { applications }]) => applications.map(application => ({ status: 'Submitted', ...application, applicantKey })))
        .filter(application => myJobs.some(job => job.id === application.jobId))
        .sort((a, b) => b.appliedAt - a.appliedAt);

    // Older applications were stored without the job's details
    const applications = activity.applications.map(application => {
        const job = allJobs.find(j => j.id === application.jobId);
        return { status: 'Submitted', title: job?.title, company: job?.company, location: job?.location, ...application, job };
    }).filter(application => application.title);

    const user = {
        ...sampleProfile,
        ...authUser,
        role: authUser?.role ?? 'seeker',
        isLoggedIn: Boolean(authUser),
        applications,
        appliedJobs: activity.applications.map(application => application.jobId),
        savedJobs: activity.savedJobs
    };

    const notifications = activity.notifications.map(notification => ({
        ...notification,
        time: timeAgo(notification.createdAt)
    }));

    const applyToJob = (jobId) => {
        const job = jobs.find(j => j.id === jobId);
        if (!job) return;
        updateActivity(current => {
            if (current.applications.some(application => application.jobId === jobId)) return current;
            return {
                applications: [{
                    jobId,
                    title: job.title,
                    company: job.company,
                    location: job.location,
                    appliedAt: Date.now(),
                    status: 'Submitted',
                    applicantName: authUser.name,
                    applicantEmail: authUser.email
                }, ...current.applications],
                notifications: [
                    createNotification('success', 'Application sent', `You applied for ${job.title} at ${job.company}.`),
                    ...current.notifications
                ]
            };
        });
    };

    const withdrawApplication = (jobId) => updateActivity(current => ({
        applications: current.applications.filter(application => application.jobId !== jobId)
    }));

    // Employer action: updates the applicant's record and lets them know
    const setApplicationStatus = (applicantKey, jobId, status) => updateAccount(applicantKey, current => {
        const application = current.applications.find(a => a.jobId === jobId);
        if (!application || application.status === status) return current;
        return {
            applications: current.applications.map(a => (a.jobId === jobId ? { ...a, status } : a)),
            notifications: [
                createNotification('info', 'Application update', `${application.title} at ${application.company}: ${status}.`),
                ...current.notifications
            ]
        };
    });

    const toggleSavedJob = (jobId) => updateActivity(current => ({
        savedJobs: current.savedJobs.includes(jobId)
            ? current.savedJobs.filter(id => id !== jobId)
            : [jobId, ...current.savedJobs]
    }));

    const postJob = (job) => {
        setPostedJobs(prev => [{ ...job, id: `posted-${Date.now()}`, postedBy: accountKey, createdAt: Date.now(), applicants: 0 }, ...prev]);
        updateActivity(current => ({
            notifications: [
                createNotification('success', 'Job published', `${job.title} is now visible to job seekers.`),
                ...current.notifications
            ]
        }));
    };

    const ownsJob = (job, id) => job.id === id && job.postedBy === accountKey;

    const updateJob = (id, changes) => setPostedJobs(prev => prev.map(job => (ownsJob(job, id) ? { ...job, ...changes } : job)));

    const deleteJob = (id) => setPostedJobs(prev => prev.filter(job => !ownsJob(job, id)));

    // Runs once per browser, so changes made while using a demo account are kept
    const loadDemoData = () => {
        if (activityByAccount[DEMO_EMPLOYER_KEY]) return;
        const demo = createDemoData();
        setPostedJobs(prev => [...prev, ...demo.jobs]);
        setActivityByAccount(prev => ({ ...demo.activity, ...prev }));
    };

    const markNotificationRead = (id) => updateActivity(current => ({
        notifications: current.notifications.map(n => (n.id === id ? { ...n, read: true } : n))
    }));

    const markAllNotificationsRead = () => updateActivity(current => ({
        notifications: current.notifications.map(n => ({ ...n, read: true }))
    }));

    const [isDarkMode, setIsDarkMode] = useState(() => {
        return localStorage.getItem('theme') === 'dark' ||
            (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    });

    useEffect(() => {
        document.documentElement.classList.toggle('dark', isDarkMode);
        localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    }, [isDarkMode]);

    const toggleTheme = () => setIsDarkMode(prev => !prev);

    const value = {
        jobs,
        myJobs,
        myApplicants,
        user,
        accountKey,
        notifications,
        isDarkMode,
        toggleTheme,
        applyToJob,
        withdrawApplication,
        setApplicationStatus,
        toggleSavedJob,
        postJob,
        updateJob,
        deleteJob,
        loadDemoData,
        markNotificationRead,
        markAllNotificationsRead
    };

    return <JobContext.Provider value={value}>{children}</JobContext.Provider>;
};

export const useJobContext = () => {
    const context = useContext(JobContext);
    if (!context) throw new Error('useJobContext must be used within a JobProvider');
    return context;
};

import { LayoutDashboard, Bookmark, MessageSquare, User, Settings, Briefcase, Search, Users, Plus } from 'lucide-react';

// inBottomBar: shown in the phone/tablet bar, which has room for five
export const seekerNavItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard/seeker', inBottomBar: true },
    { icon: Search, label: 'Explore', path: '/explorejobs', inBottomBar: true },
    { icon: Bookmark, label: 'Saved', path: '/saved', inBottomBar: true },
    { icon: MessageSquare, label: 'Messages', badge: '3', path: '/messages/seeker', inBottomBar: true },
    { icon: User, label: 'Profile', path: '/profile/seeker', inBottomBar: true },
    { icon: Settings, label: 'Settings', path: '/settings' },
];

export const employerNavItems = [
    { icon: Briefcase, label: 'Employer Hub', shortLabel: 'Hub', path: '/dashboard/employer', inBottomBar: true },
    { icon: Plus, label: 'Post a Job', shortLabel: 'Post', path: '/employer/postjob', inBottomBar: true },
    { icon: Users, label: 'Candidates', path: '/candidates', inBottomBar: true },
    { icon: MessageSquare, label: 'Messages', badge: '12', path: '/messages/employer', inBottomBar: true },
    { icon: User, label: 'Company Profile', shortLabel: 'Company', path: '/profile/employer', inBottomBar: true },
    { icon: Settings, label: 'Settings', path: '/settings' },
];

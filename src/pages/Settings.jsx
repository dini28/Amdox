import { useState } from 'react';
import { DashboardContainer } from '../components/dashboard/common/DashboardContainer';
import DashboardHeader from '../components/dashboard/common/DashboardHeader';
import SettingsSidebar from '../components/settings/SettingsSidebar';
import ProfileSettings from '../components/settings/ProfileSettings';
import AccountSettings from '../components/settings/AccountSettings';
import NotificationSettings from '../components/settings/NotificationSettings';
import BillingSettings from '../components/settings/BillingSettings';

const Settings = () => {
    const [activeTab, setActiveTab] = useState('profile');

    return (
        <DashboardContainer>
            <DashboardHeader
                title="Account"
                highlight="Settings"
                description="Manage your preferences and account security."
            />

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Sidebar Navigation */}
                <SettingsSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

                {/* Main Content Area */}
                <div className="flex-1 bg-white rounded-[32px] p-8 border border-slate-200 shadow-sm min-h-[600px]">
                    {activeTab === 'profile' && <ProfileSettings />}
                    {activeTab === 'account' && <AccountSettings />}
                    {activeTab === 'notifications' && <NotificationSettings />}
                    {activeTab === 'billing' && <BillingSettings />}
                </div>
            </div>
        </DashboardContainer>
    );
};

export default Settings;

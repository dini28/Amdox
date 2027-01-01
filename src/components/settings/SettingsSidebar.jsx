import { User, Shield, Bell, CreditCard } from 'lucide-react';

const SettingsSidebar = ({ activeTab, setActiveTab }) => {
    const tabs = [
        { id: 'profile', label: 'Public Profile', icon: User },
        { id: 'account', label: 'Account & Security', icon: Shield },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'billing', label: 'Billing & Plans', icon: CreditCard },
    ];

    return (
        <div className="w-full lg:w-64 space-y-1">
            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${activeTab === tab.id
                        ? "bg-slate-900 text-white shadow-lg shadow-slate-900/10"
                        : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                        }`}
                >
                    <tab.icon className={`w-4 h-4 ${activeTab === tab.id ? "text-brand-400" : "text-slate-400"}`} />
                    {tab.label}
                </button>
            ))}
        </div>
    );
};

export default SettingsSidebar;

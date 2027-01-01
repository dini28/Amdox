import { Save } from 'lucide-react';
import Button from '../Button';

const NotificationSettings = () => {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {[
                { title: "Email Notifications", items: ["New Job Matches", "Application Status Updates", "Marketing Emails"] },
                { title: "Push Notifications", items: ["Direct Messages", "Interview Reminders", "Profile Views"] }
            ].map((section, idx) => (
                <div key={idx} className="space-y-4">
                    <h3 className="text-lg font-bold text-slate-900">{section.title}</h3>
                    <div className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden">
                        {section.items.map((item, i) => (
                            <div key={i} className="flex items-center justify-between p-4 border-b border-slate-200 last:border-0 hover:bg-white transition-colors">
                                <span className="font-medium text-slate-700">{item}</span>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" className="sr-only peer" defaultChecked />
                                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                                </label>
                            </div>
                        ))}
                    </div>
                </div>
            ))}

            <div className="flex justify-end pt-6 border-t border-slate-100">
                <Button variant="primary" icon={Save}>Save Preferences</Button>
            </div>
        </div>
    );
};

export default NotificationSettings;

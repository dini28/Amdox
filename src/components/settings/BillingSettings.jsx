import { CreditCard } from 'lucide-react';
import Button from '../Button';

const BillingSettings = () => (
    <div className="text-center py-20 animate-in fade-in duration-500">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CreditCard className="w-8 h-8 text-slate-400" />
        </div>
        <h3 className="text-lg font-bold text-slate-900">Billing Portal</h3>
        <p className="text-slate-500 mt-2 mb-6 max-w-sm mx-auto">Manage your subscription, view invoices, and update payment methods securely.</p>
        <Button variant="outline" className="mx-auto">Open Billing Dashboard</Button>
    </div>
);

export default BillingSettings;

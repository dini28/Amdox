import Button from '../../Button';

const EmptyState = ({ icon, title, message, actionLabel, onAction }) => {
    const Icon = icon;
    return (
        <div className="px-6 py-12 text-center">
            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center">
                <Icon className="w-6 h-6" />
            </div>
            <p className="font-bold text-slate-900">{title}</p>
            <p className="text-sm text-slate-500 mt-1 max-w-sm mx-auto">{message}</p>
            {actionLabel && <Button onClick={onAction} size="sm" className="mt-5 min-h-11">{actionLabel}</Button>}
        </div>
    );
};

export default EmptyState;

import { useState } from 'react';

// Asks once more, in place, before running an action that can't be undone
const ConfirmButton = ({ label, question, onConfirm }) => {
    const [isAsking, setIsAsking] = useState(false);

    if (!isAsking) {
        return (
            <button type="button" onClick={() => setIsAsking(true)} className="min-h-11 px-3 rounded-xl text-sm font-bold text-red-600 hover:bg-red-50 transition-colors">
                {label}
            </button>
        );
    }

    return (
        <span className="flex flex-wrap items-center gap-1">
            <span className="text-sm font-medium text-slate-600 px-1">{question}</span>
            <button type="button" onClick={onConfirm} className="min-h-11 px-3 rounded-xl text-sm font-bold bg-red-600 text-white hover:bg-red-700 transition-colors">
                Yes, {label.toLowerCase()}
            </button>
            <button type="button" onClick={() => setIsAsking(false)} className="min-h-11 px-3 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-100 transition-colors">
                Cancel
            </button>
        </span>
    );
};

export default ConfirmButton;

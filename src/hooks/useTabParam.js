import { useSearchParams } from 'react-router-dom';

// Keeps the open tab in the URL (?tab=...) so refresh and links land on it
export function useTabParam(tabs) {
    const [searchParams, setSearchParams] = useSearchParams();
    const requested = searchParams.get('tab');
    const activeTab = tabs.includes(requested) ? requested : tabs[0];
    const setActiveTab = (tab) => setSearchParams(tab === tabs[0] ? {} : { tab }, { replace: true });
    return [activeTab, setActiveTab];
}

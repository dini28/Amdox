export const DashboardContainer = ({ children }) => {
    return (
        <div className="min-h-screen bg-page px-4 pt-24 pb-10 sm:px-6 lg:px-8 lg:pt-28">
            <div className="max-w-[1600px] mx-auto space-y-6 lg:space-y-8">
                {children}
            </div>
        </div>
    );
};

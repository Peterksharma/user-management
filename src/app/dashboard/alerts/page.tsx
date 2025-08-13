import AlertFeed from "@/components/global/alerts/AlertFeed";

export default function Alerts() {
    return (
        <div className="p-6 space-y-6">
            <div className="text-center space-y-4">
                <h1 className="text-3xl font-bold text-gray-900">System Alerts</h1>
                <p className="text-gray-600">Monitor and manage all system alerts and notifications</p>
            </div>
            <AlertFeed 
                variant="full" 
                maxHeight="max-h-[calc(100vh-200px)]"
                showHeader={true}
                showFooter={true}
            />
        </div>
    );
}
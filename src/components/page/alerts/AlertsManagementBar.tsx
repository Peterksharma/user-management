import CreateAlertSheet from "./CreateAlertSheet";
import ManageAlertsSheet from "./ManageAlertsSheet";

interface AlertsManagementBarProps {
    onAlertCreated: () => void;
    onAlertUpdated: () => void;
}

export default function AlertsManagementBar({ onAlertCreated, onAlertUpdated }: AlertsManagementBarProps) {
    return (
        <div className="flex justify-between items-center p-8 bg-white border border-gray-200 rounded-lg shadow-sm">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold text-gray-900">Alert Management</h2>
                <div className="text-gray-600">Create and manage system alerts and notifications</div>
            </div>
            <div className="flex gap-4">
                <CreateAlertSheet onAlertCreated={onAlertCreated} />
                <ManageAlertsSheet onAlertUpdated={onAlertUpdated} />
            </div>
        </div>
    );
}

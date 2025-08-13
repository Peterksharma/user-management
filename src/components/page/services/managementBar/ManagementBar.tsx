import AddServiceSheet from "./addServiceSheet";
import DeleteServiceSheet from "./deleteServiceSheet";

interface ManagementBarProps {
    onServiceDeleted: () => void;
}

export default function ManagementBar({ onServiceDeleted }: ManagementBarProps) {
    return (
        <div className="flex justify-between items-center p-8 bg-white border border-gray-200 rounded-lg shadow-sm">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold text-gray-900">Service Management</h2>
                <div className="text-gray-600">Manage and monitor all services in the system</div>
            </div>
            <div className="flex gap-4">
                <AddServiceSheet />
                <DeleteServiceSheet onServiceDeleted={onServiceDeleted} />
            </div>
        </div>
    );
}

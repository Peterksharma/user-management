import AddServiceSheet from "./addServiceSheet";
import DeleteServiceSheet from "./deleteServiceSheet";

export default function ManagementBar() {
    return (
        <div className="flex justify-between items-center p-6 bg-white border-b">
            <div>
                <h2 className="text-2xl font-bold text-gray-900">Service Management</h2>
                <div className="text-gray-600">Manage and monitor all services in the system</div>
            </div>
            <div className="flex gap-3">
                <AddServiceSheet />
                <DeleteServiceSheet />
            </div>
        </div>
    );
}

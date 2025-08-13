import AddUserSheet from "./addUserSheet";
import DeleteUserSheet from "./deleteUserSheet";

interface ManagementBarProps {
    onUserCreated: () => void;
    onUserDeleted: () => void;
}

export default function ManagementBar({ onUserCreated, onUserDeleted }: ManagementBarProps) {
    return (
        <div className="flex justify-between items-center p-8 bg-white border border-gray-200 rounded-lg shadow-sm">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
                <div className="text-gray-600">The place you go to manage your users</div>
            </div>
            <div className="flex gap-4">
                <AddUserSheet onUserCreated={onUserCreated} />
                <DeleteUserSheet onUserDeleted={onUserDeleted} />
            </div>
        </div>
    );
}
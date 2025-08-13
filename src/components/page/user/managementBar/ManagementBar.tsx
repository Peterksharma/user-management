import AddUserSheet from "./addUserSheet";
import DeleteUserSheet from "./deleteUserSheet";

export default function ManagementBar() {
    return (
        <div className="flex justify-between items-center p-6 bg-white border-b">
            <div>
                <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
                <div className="text-gray-600">The place you go to manage your users</div>
            </div>
            <div className="flex gap-3">
                <AddUserSheet />
                <DeleteUserSheet />
            </div>
        </div>
    );
}
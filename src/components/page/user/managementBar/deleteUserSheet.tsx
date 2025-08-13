"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Trash2, AlertTriangle } from "lucide-react";
import userData from "@/data/users/user.json";
import { Label } from "@/components/ui/label";

export default function DeleteUserSheet() {
    const [open, setOpen] = useState(false);
    const [selectedUsers, setSelectedUsers] = useState<Set<string>>(new Set());

    const handleUserSelection = (userId: string, checked: boolean) => {
        const newSelected = new Set(selectedUsers);
        if (checked) {
            newSelected.add(userId);
        } else {
            newSelected.delete(userId);
        }
        setSelectedUsers(newSelected);
    };

    const handleDelete = () => {
        if (selectedUsers.size === 0) return;
        
        // TODO: Implement user deletion logic
        console.log("Deleting users:", Array.from(selectedUsers));
        setSelectedUsers(new Set());
        setOpen(false);
    };

    const handleSelectAll = (checked: boolean) => {
        if (checked) {
            setSelectedUsers(new Set(userData.users.map(user => user.id)));
        } else {
            setSelectedUsers(new Set());
        }
    };

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button variant="destructive">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Remove User
                </Button>
            </SheetTrigger>
            <SheetContent className="w-[400px] sm:w-[600px]">
                <SheetHeader>
                    <SheetTitle>Remove Users</SheetTitle>
                    <SheetDescription>
                        Select the users you want to remove from the system.
                    </SheetDescription>
                </SheetHeader>
                
                <div className="mt-6 space-y-4">
                    {/* Select All Checkbox */}
                    <div className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                        <Checkbox
                            id="select-all"
                            checked={selectedUsers.size === userData.users.length}
                            onCheckedChange={handleSelectAll}
                        />
                        <Label htmlFor="select-all" className="font-medium">
                            Select All Users ({userData.users.length})
                        </Label>
                    </div>

                    {/* Users List */}
                    <div className="space-y-2 max-h-96 overflow-y-auto">
                        {userData.users.map((user) => (
                            <div key={user.id} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50">
                                <Checkbox
                                    id={user.id}
                                    checked={selectedUsers.has(user.id)}
                                    onCheckedChange={(checked) => handleUserSelection(user.id, checked as boolean)}
                                />
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="font-medium text-gray-900">
                                                {user.firstName} {user.lastName}
                                            </p>
                                            <p className="text-sm text-gray-600">{user.email}</p>
                                        </div>
                                        <div className="text-right">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                                user.role === 'Admin' ? 'bg-red-100 text-red-800' :
                                                user.role === 'Manager' ? 'bg-blue-100 text-blue-800' :
                                                user.role === 'Executive' ? 'bg-purple-100 text-purple-800' :
                                                'bg-gray-100 text-gray-800'
                                            }`}>
                                                {user.role}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
                                        <span>{user.department}</span>
                                        <span>{user.jobTitle}</span>
                                        <span className={`px-2 py-1 rounded-full ${
                                            user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                        }`}>
                                            {user.status}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Warning Message */}
                    {selectedUsers.size > 0 && (
                        <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                            <AlertTriangle className="w-5 h-5 text-red-600" />
                            <div className="text-sm text-red-800">
                                <strong>Warning:</strong> You are about to delete {selectedUsers.size} user(s). 
                                This action cannot be undone.
                            </div>
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-4">
                        <Button 
                            onClick={handleDelete}
                            disabled={selectedUsers.size === 0}
                            variant="destructive" 
                            className="flex-1"
                        >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete {selectedUsers.size > 0 ? `(${selectedUsers.size})` : ''} Users
                        </Button>
                        <Button 
                            type="button" 
                            variant="outline" 
                            onClick={() => setOpen(false)} 
                            className="flex-1"
                        >
                            Cancel
                        </Button>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
}

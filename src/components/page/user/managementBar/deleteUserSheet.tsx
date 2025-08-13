"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Trash2, AlertTriangle, Loader2 } from "lucide-react";
import { Label } from "@/components/ui/label";
import { supabase } from "@/lib/supabase";

interface User {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    department: string;
    job_title: string;
    role: string;
    status: string;
}

interface DeleteUserSheetProps {
    onUserDeleted: () => void;
}

export default function DeleteUserSheet({ onUserDeleted }: DeleteUserSheetProps) {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [users, setUsers] = useState<User[]>([]);
    const [selectedUsers, setSelectedUsers] = useState<Set<string>>(new Set());

    // Fetch users when component mounts
    useEffect(() => {
        if (open) {
            fetchUsers();
        }
    }, [open]);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('users')
                .select('id, first_name, last_name, email, department, job_title, role, status')
                .order('first_name');

            if (error) throw error;
            setUsers(data || []);
        } catch (error) {
            console.error('Error fetching users:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleUserSelection = (userId: string, checked: boolean) => {
        const newSelected = new Set(selectedUsers);
        if (checked) {
            newSelected.add(userId);
        } else {
            newSelected.delete(userId);
        }
        setSelectedUsers(newSelected);
    };

    const handleDelete = async () => {
        if (selectedUsers.size === 0) return;
        
        setDeleting(true);
        try {
            // Delete users (this will cascade to user_services due to foreign key constraints)
            const { error } = await supabase
                .from('users')
                .delete()
                .in('id', Array.from(selectedUsers));

            if (error) throw error;

            // Success - close the sheet and reset
            setSelectedUsers(new Set());
            setOpen(false);
            
            // Notify parent component to refresh
            onUserDeleted();
            
        } catch (error) {
            console.error('Error deleting users:', error);
            // Handle error - show error message to user
        } finally {
            setDeleting(false);
        }
    };

    const handleSelectAll = (checked: boolean) => {
        if (checked) {
            setSelectedUsers(new Set(users.map(user => user.id)));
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
            <SheetContent className="w-[500px] sm:w-[700px]">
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
                            checked={selectedUsers.size === users.length && users.length > 0}
                            onCheckedChange={handleSelectAll}
                        />
                        <Label htmlFor="select-all" className="font-medium">
                            Select All Users ({users.length})
                        </Label>
                    </div>

                    {/* Users List */}
                    <div className="space-y-2 max-h-96 overflow-y-auto">
                        {loading ? (
                            <div className="flex items-center justify-center p-8">
                                <Loader2 className="w-6 h-6 animate-spin text-gray-500" />
                                <span className="ml-2 text-gray-500">Loading users...</span>
                            </div>
                        ) : users.length === 0 ? (
                            <div className="text-center p-8 text-gray-500">
                                No users found
                            </div>
                        ) : (
                            users.map((user) => (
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
                                                    {user.first_name} {user.last_name}
                                                </p>
                                                <p className="text-sm text-gray-600">{user.email}</p>
                                            </div>
                                            <div className="text-right">
                                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                                    user.role === 'Admin' ? 'bg-red-100 text-red-800' :
                                                    'bg-gray-100 text-gray-800'
                                                }`}>
                                                    {user.role}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
                                            <span>{user.department}</span>
                                            <span>{user.job_title}</span>
                                            <span className={`px-2 py-1 rounded-full ${
                                                user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                            }`}>
                                                {user.status}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Warning Message */}
                    {selectedUsers.size > 0 && (
                        <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                            <AlertTriangle className="w-5 h-5 text-red-600" />
                            <div className="text-sm text-red-800">
                                <strong>Warning:</strong> You are about to delete {selectedUsers.size} user(s). 
                                This action cannot be undone and will also remove all associated service subscriptions.
                            </div>
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-4">
                        <Button 
                            onClick={handleDelete}
                            disabled={selectedUsers.size === 0 || deleting}
                            variant="destructive" 
                            className="flex-1"
                        >
                            {deleting ? (
                                <>
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    Deleting...
                                </>
                            ) : (
                                <>
                                    <Trash2 className="w-4 h-4 mr-2" />
                                    Delete {selectedUsers.size > 0 ? `(${selectedUsers.size})` : ''} Users
                                </>
                            )}
                        </Button>
                        <Button 
                            type="button" 
                            variant="outline" 
                            onClick={() => setOpen(false)} 
                            className="flex-1"
                            disabled={deleting}
                        >
                            Cancel
                        </Button>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
}

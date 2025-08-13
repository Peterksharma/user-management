"use client";

import { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronRight } from "lucide-react";
import EditUserSheet from "../managementBar/EditUserSheet";
import ManageUserServicesSheet from "../managementBar/ManageUserServicesSheet";

interface User {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    department: string;
    job_title: string;
    role: string;
    status: string;
    last_login: string;
    timezone: string;
    created_at: string;
    updated_at: string;
    user_services?: Array<{
        id: string;
        status: string;
        assigned_date: string;
        renewal_date: string;
        notes: string;
        services: {
            id: string;
            name: string;
            category: string;
            cost: number;
            billing_cycle: string;
            status: string;
        };
    }>;
}

interface UserTableProps {
    users: User[];
    onUserUpdated: () => void;
    onUserServicesUpdated: () => void;
}

export default function UserTable({ users, onUserUpdated, onUserServicesUpdated }: UserTableProps) {
    const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());

    const toggleRow = (index: number) => {
        const newExpandedRows = new Set(expandedRows);
        if (newExpandedRows.has(index)) {
            newExpandedRows.delete(index);
        } else {
            newExpandedRows.add(index);
        }
        setExpandedRows(newExpandedRows);
    };

    const formatDate = (dateString: string) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const getTotalServiceCost = (userServices: User['user_services'] = []) => {
        return userServices.reduce((total, us) => total + (us.services?.cost || 0), 0);
    };

    const getPrimaryService = (userServices: User['user_services'] = []) => {
        const activeService = userServices.find(us => us.status === 'Active');
        return activeService?.services?.name || 'No Service';
    };

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead></TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Primary Service</TableHead>
                    <TableHead>Total Cost</TableHead>
                    <TableHead>Created At</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {users.map((user, index) => {
                    const isExpanded = expandedRows.has(index);
                    return [
                        <TableRow key={`user-${index}`}>
                            <TableCell>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => toggleRow(index)}
                                    className="p-0 h-6 w-6"
                                >
                                    {isExpanded ? (
                                        <ChevronDown className="h-4 w-4" />
                                    ) : (
                                        <ChevronRight className="h-4 w-4" />
                                    )}
                                </Button>
                            </TableCell>
                            <TableCell className="font-medium">{user.first_name} {user.last_name}</TableCell>
                            <TableCell>{user.email}</TableCell>
                            <TableCell>{user.phone || 'N/A'}</TableCell>
                            <TableCell>
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                    user.role === 'Admin' ? 'bg-red-100 text-red-800' :
                                    'bg-gray-100 text-gray-800'
                                }`}>
                                    {user.role}
                                </span>
                            </TableCell>
                            <TableCell>
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                    user.status === 'Active' ? 'bg-green-100 text-green-800' :
                                    'bg-red-100 text-red-800'
                                }`}>
                                    {user.status}
                                </span>
                            </TableCell>
                            <TableCell>{getPrimaryService(user.user_services)}</TableCell>
                            <TableCell>${getTotalServiceCost(user.user_services).toFixed(2)}</TableCell>
                            <TableCell>{formatDate(user.created_at)}</TableCell>
                        </TableRow>,
                        isExpanded && (
                            <TableRow key={`details-${index}`}>
                                <TableCell colSpan={9}>
                                    <div className="p-6 bg-gray-50 rounded-lg space-y-6">
                                        {/* Personal Information Card */}
                                        <div className="bg-white p-4 rounded-lg border">
                                            <h4 className="font-semibold text-lg mb-3 text-gray-800">Personal Information</h4>
                                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Job Title</span>
                                                    <p className="text-sm">{user.job_title || 'N/A'}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Department</span>
                                                    <p className="text-sm">{user.department || 'N/A'}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Phone</span>
                                                    <p className="text-sm">{user.phone || 'N/A'}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Timezone</span>
                                                    <p className="text-sm">{user.timezone || 'UTC'}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Role</span>
                                                    <p className="text-sm">{user.role}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Status</span>
                                                    <p className="text-sm">{user.status}</p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* All Services Card */}
                                        <div className="bg-white p-4 rounded-lg border">
                                            <div className="flex justify-between items-center mb-3">
                                                <h4 className="font-semibold text-lg text-gray-800">All Services ({user.user_services?.length || 0})</h4>
                                                <div className="flex gap-2">
                                                    <EditUserSheet user={user} onUserUpdated={onUserUpdated} />
                                                    <ManageUserServicesSheet user={user} onUserServicesUpdated={onUserServicesUpdated} />
                                                </div>
                                            </div>
                                            {user.user_services && user.user_services.length > 0 ? (
                                                <div className="space-y-4">
                                                    {user.user_services.map((userService, subIndex) => (
                                                        <div key={subIndex} className="border rounded-lg p-3 bg-gray-50">
                                                            <div className="flex justify-between items-start mb-2">
                                                                <h5 className="font-medium text-gray-800">{userService.services?.name || 'Unknown Service'}</h5>
                                                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                                                    userService.status === 'Active' ? 'bg-green-100 text-green-800' :
                                                                    userService.status === 'Inactive' ? 'bg-red-100 text-red-800' :
                                                                    'bg-yellow-100 text-yellow-800'
                                                                }`}>
                                                                    {userService.status}
                                                                </span>
                                                            </div>
                                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                                                                <div>
                                                                    <span className="font-medium text-gray-600">Category:</span>
                                                                    <p>{userService.services?.category || 'N/A'}</p>
                                                                </div>
                                                                <div>
                                                                    <span className="font-medium text-gray-600">Cost:</span>
                                                                    <p className="font-medium">${userService.services?.cost || 0}</p>
                                                                </div>
                                                                <div>
                                                                    <span className="font-medium text-gray-600">Billing:</span>
                                                                    <p>{userService.services?.billing_cycle || 'N/A'}</p>
                                                                </div>
                                                                <div>
                                                                    <span className="font-medium text-gray-600">Assigned:</span>
                                                                    <p>{formatDate(userService.assigned_date)}</p>
                                                                </div>
                                                            </div>
                                                            {userService.notes && (
                                                                <div className="mt-2 pt-2 border-t">
                                                                    <span className="font-medium text-gray-600 text-sm">Notes:</span>
                                                                    <p className="text-sm">{userService.notes}</p>
                                                                </div>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : (
                                                <p className="text-gray-500 text-sm">No services assigned</p>
                                            )}
                                        </div>

                                        {/* Account & Security Card */}
                                        <div className="bg-white p-4 rounded-lg border">
                                            <h4 className="font-semibold text-lg mb-3 text-gray-800">Account & Security</h4>
                                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Last Login</span>
                                                    <p className="text-sm">{formatDate(user.last_login)}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Created At</span>
                                                    <p className="text-sm">{formatDate(user.created_at)}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Updated At</span>
                                                    <p className="text-sm">{formatDate(user.updated_at)}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </TableCell>
                            </TableRow>
                        )
                    ].filter(Boolean);
                })}
            </TableBody>
        </Table>
    );
}

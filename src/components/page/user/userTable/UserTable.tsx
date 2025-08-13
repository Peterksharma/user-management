"use client";

import { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronRight } from "lucide-react";

interface User {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    country: string;
    department: string;
    jobTitle: string;
    manager: string | null;
    role: string;
    status: string;
    lastLogin: string;
    createdAt: string;
    updatedAt: string;
    avatar: string;
    timezone: string;
    language: string;
    twoFactorEnabled: boolean;
    subscriptions: Array<{
        name: string;
        type: string;
        status: string;
        cost: number;
        billingCycle: string;
        startDate: string;
        endDate: string;
    }>;
    permissions: string[];
    assignedServices: string[];
    emergencyContact: {
        name: string;
        relationship: string;
        phone: string;
        email: string;
    };
}

interface UserTableProps {
    users: User[];
}

interface Subscription {
    name: string;
    type: string;
    status: string;
    cost: number;
    billingCycle: string;
    startDate: string;
    endDate: string;
}

export default function UserTable({ users }: UserTableProps) {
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
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const getTotalSubscriptionCost = (subscriptions: Subscription[]) => {
        return subscriptions.reduce((total, sub) => total + sub.cost, 0);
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
                    <TableHead>Primary Subscription</TableHead>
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
                            <TableCell className="font-medium">{user.firstName} {user.lastName}</TableCell>
                            <TableCell>{user.email}</TableCell>
                            <TableCell>{user.phone}</TableCell>
                            <TableCell>
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                    user.role === 'Admin' ? 'bg-red-100 text-red-800' :
                                    user.role === 'Manager' ? 'bg-blue-100 text-blue-800' :
                                    user.role === 'Executive' ? 'bg-purple-100 text-purple-800' :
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
                            <TableCell>{user.subscriptions[0]?.name || 'No Subscription'}</TableCell>
                            <TableCell>${getTotalSubscriptionCost(user.subscriptions)}</TableCell>
                            <TableCell>{formatDate(user.createdAt)}</TableCell>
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
                                                    <p className="text-sm">{user.jobTitle}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Department</span>
                                                    <p className="text-sm">{user.department}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Manager</span>
                                                    <p className="text-sm">{user.manager ? `ID: ${user.manager}` : 'None'}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Address</span>
                                                    <p className="text-sm">{user.address}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">City, State</span>
                                                    <p className="text-sm">{user.city}, {user.state} {user.zip}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Country</span>
                                                    <p className="text-sm">{user.country}</p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* All Subscriptions Card */}
                                        <div className="bg-white p-4 rounded-lg border">
                                            <h4 className="font-semibold text-lg mb-3 text-gray-800">All Subscriptions ({user.subscriptions.length})</h4>
                                            <div className="space-y-4">
                                                {user.subscriptions.map((subscription, subIndex) => (
                                                    <div key={subIndex} className="border rounded-lg p-3 bg-gray-50">
                                                        <div className="flex justify-between items-start mb-2">
                                                            <h5 className="font-medium text-gray-800">{subscription.name}</h5>
                                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                                                subscription.status === 'Active' ? 'bg-green-100 text-green-800' :
                                                                'bg-red-100 text-red-800'
                                                            }`}>
                                                                {subscription.status}
                                                            </span>
                                                        </div>
                                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                                                            <div>
                                                                <span className="font-medium text-gray-600">Type:</span>
                                                                <p>{subscription.type}</p>
                                                            </div>
                                                            <div>
                                                                <span className="font-medium text-gray-600">Cost:</span>
                                                                <p className="font-medium">${subscription.cost}</p>
                                                            </div>
                                                            <div>
                                                                <span className="font-medium text-gray-600">Billing:</span>
                                                                <p>{subscription.billingCycle}</p>
                                                            </div>
                                                            <div>
                                                                <span className="font-medium text-gray-600">Start:</span>
                                                                <p>{formatDate(subscription.startDate)}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Account & Security Card */}
                                        <div className="bg-white p-4 rounded-lg border">
                                            <h4 className="font-semibold text-lg mb-3 text-gray-800">Account & Security</h4>
                                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Last Login</span>
                                                    <p className="text-sm">{formatDate(user.lastLogin)}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">2FA Enabled</span>
                                                    <p className="text-sm">{user.twoFactorEnabled ? 'Yes' : 'No'}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Timezone</span>
                                                    <p className="text-sm">{user.timezone}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Language</span>
                                                    <p className="text-sm">{user.language}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Updated At</span>
                                                    <p className="text-sm">{formatDate(user.updatedAt)}</p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Permissions & Services Card */}
                                        <div className="bg-white p-4 rounded-lg border">
                                            <h4 className="font-semibold text-lg mb-3 text-gray-800">Permissions & Services</h4>
                                            <div className="space-y-4">
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Permissions</span>
                                                    <div className="flex flex-wrap gap-2 mt-1">
                                                        {user.permissions.map((permission, idx) => (
                                                            <span key={idx} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                                                                {permission}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Assigned Services</span>
                                                    <div className="flex flex-wrap gap-2 mt-1">
                                                        {user.assignedServices.map((service, idx) => (
                                                            <span key={idx} className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                                                                {service}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Emergency Contact Card */}
                                        <div className="bg-white p-4 rounded-lg border">
                                            <h4 className="font-semibold text-lg mb-3 text-gray-800">Emergency Contact</h4>
                                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Name</span>
                                                    <p className="text-sm">{user.emergencyContact.name}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Relationship</span>
                                                    <p className="text-sm">{user.emergencyContact.relationship}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Phone</span>
                                                    <p className="text-sm">{user.emergencyContact.phone}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Email</span>
                                                    <p className="text-sm">{user.emergencyContact.email}</p>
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

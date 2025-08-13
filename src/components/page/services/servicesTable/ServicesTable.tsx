"use client";

import { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronRight, Edit, Trash2 } from "lucide-react";
import EditServiceSheet from "../managementBar/EditServiceSheet";
import DeleteServiceSheet from "../managementBar/deleteServiceSheet";

interface Service {
    id: string;
    name: string;
    category: string;
    description: string;
    cost: number;
    billing_cycle: string;
    status: string;
    license_type: string;
    created_at: string;
    updated_at: string;
}

interface ServicesTableProps {
    services: Service[];
    onServiceUpdated: () => void;
}

export default function ServicesTable({ services, onServiceUpdated }: ServicesTableProps) {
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

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead></TableHead>
                    <TableHead>Service Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Cost</TableHead>
                    <TableHead>Billing Cycle</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>License Type</TableHead>
                    <TableHead>Created At</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {services.map((service, index) => {
                    const isExpanded = expandedRows.has(index);
                    return [
                        <TableRow key={`service-${index}`}>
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
                            <TableCell className="font-medium">{service.name}</TableCell>
                            <TableCell>
                                <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                    {service.category}
                                </span>
                            </TableCell>
                            <TableCell className="font-medium">${service.cost}</TableCell>
                            <TableCell>{service.billing_cycle}</TableCell>
                            <TableCell>
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                    service.status === 'Active' ? 'bg-green-100 text-green-800' :
                                    'bg-red-100 text-red-800'
                                }`}>
                                    {service.status}
                                </span>
                            </TableCell>
                            <TableCell>{service.license_type}</TableCell>
                            <TableCell>{formatDate(service.created_at)}</TableCell>
                            <TableCell className="text-right">
                                <div className="flex justify-end gap-2">
                                    <EditServiceSheet service={service} onServiceUpdated={onServiceUpdated} />
                                    <DeleteServiceSheet onServiceDeleted={onServiceUpdated} />
                                </div>
                            </TableCell>
                        </TableRow>,
                        isExpanded && (
                            <TableRow key={`details-${index}`}>
                                <TableCell colSpan={9}>
                                    <div className="p-6 bg-gray-50 rounded-lg space-y-6">
                                        {/* Service Details Card */}
                                        <div className="bg-white p-4 rounded-lg border">
                                            <h4 className="font-semibold text-lg mb-3 text-gray-800">Service Details</h4>
                                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Description</span>
                                                    <p className="text-sm">{service.description || 'No description available'}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Category</span>
                                                    <p className="text-sm">{service.category}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Cost</span>
                                                    <p className="text-sm font-medium">${service.cost}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Billing Cycle</span>
                                                    <p className="text-sm">{service.billing_cycle}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">License Type</span>
                                                    <p className="text-sm">{service.license_type}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Status</span>
                                                    <p className="text-sm">{service.status}</p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Timestamps Card */}
                                        <div className="bg-white p-4 rounded-lg border">
                                            <h4 className="font-semibold text-lg mb-3 text-gray-800">Timestamps</h4>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Created At</span>
                                                    <p className="text-sm">{formatDate(service.created_at)}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Updated At</span>
                                                    <p className="text-sm">{formatDate(service.updated_at)}</p>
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

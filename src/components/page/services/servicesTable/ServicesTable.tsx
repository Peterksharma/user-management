"use client";

import { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronRight } from "lucide-react";

interface Service {
    id: string;
    name: string;
    category: string;
    provider: string;
    description: string;
    cost: number;
    billingCycle: string;
    status: string;
    licenseType: string;
    features: string[];
    createdAt: string;
    updatedAt: string;
}

interface ServicesTableProps {
    services: Service[];
}

export default function ServicesTable({ services }: ServicesTableProps) {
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
                    <TableHead>Provider</TableHead>
                    <TableHead>Cost</TableHead>
                    <TableHead>Billing Cycle</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>License Type</TableHead>
                    <TableHead>Created At</TableHead>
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
                            <TableCell>{service.provider}</TableCell>
                            <TableCell className="font-medium">${service.cost}</TableCell>
                            <TableCell>{service.billingCycle}</TableCell>
                            <TableCell>
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                    service.status === 'Active' ? 'bg-green-100 text-green-800' :
                                    'bg-red-100 text-red-800'
                                }`}>
                                    {service.status}
                                </span>
                            </TableCell>
                            <TableCell>{service.licenseType}</TableCell>
                            <TableCell>{formatDate(service.createdAt)}</TableCell>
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
                                                    <p className="text-sm">{service.description}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Provider</span>
                                                    <p className="text-sm">{service.provider}</p>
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
                                                    <p className="text-sm">{service.billingCycle}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">License Type</span>
                                                    <p className="text-sm">{service.licenseType}</p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Features Card */}
                                        <div className="bg-white p-4 rounded-lg border">
                                            <h4 className="font-semibold text-lg mb-3 text-gray-800">Features ({service.features.length})</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {service.features.map((feature, idx) => (
                                                    <span key={idx} className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">
                                                        {feature}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Timestamps Card */}
                                        <div className="bg-white p-4 rounded-lg border">
                                            <h4 className="font-semibold text-lg mb-3 text-gray-800">Timestamps</h4>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Created At</span>
                                                    <p className="text-sm">{formatDate(service.createdAt)}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-600 text-sm">Last Updated</span>
                                                    <p className="text-sm">{formatDate(service.updatedAt)}</p>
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

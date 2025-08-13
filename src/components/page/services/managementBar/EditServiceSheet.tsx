"use client";

import { useState, useEffect } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Edit } from "lucide-react";
import { supabase } from "@/lib/supabase";

interface Service {
    id: string;
    name: string;
    description: string;
    category: string;
    cost: number;
    billing_cycle: string;
    status: string;
    license_type: string;
    created_at: string;
    updated_at: string;
}

interface EditServiceSheetProps {
    service: Service;
    onServiceUpdated: () => void;
}

export default function EditServiceSheet({ service, onServiceUpdated }: EditServiceSheetProps) {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: service.name,
        description: service.description,
        category: service.category,
        cost: service.cost,
        billing_cycle: service.billing_cycle,
        status: service.status,
        license_type: service.license_type
    });

    useEffect(() => {
        setFormData({
            name: service.name,
            description: service.description,
            category: service.category,
            cost: service.cost,
            billing_cycle: service.billing_cycle,
            status: service.status,
            license_type: service.license_type
        });
    }, [service]);

    const handleInputChange = (field: string, value: string | number) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const { error } = await supabase
                .from('services')
                .update({
                    name: formData.name,
                    description: formData.description,
                    category: formData.category,
                    cost: formData.cost,
                    billing_cycle: formData.billing_cycle,
                    status: formData.status,
                    license_type: formData.license_type,
                    updated_at: new Date().toISOString()
                })
                .eq('id', service.id);

            if (error) {
                console.error('Error updating service:', error);
                alert('Failed to update service');
                return;
            }

            alert('Service updated successfully!');
            setOpen(false);
            onServiceUpdated();
        } catch (error) {
            console.error('Error updating service:', error);
            alert('Failed to update service');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="h-8 px-3">
                    <Edit className="h-4 w-4 mr-1" />
                    Edit
                </Button>
            </SheetTrigger>
            <SheetContent className="w-[500px] sm:w-[700px] overflow-y-auto">
                <SheetHeader>
                    <SheetTitle>Edit Service: {service.name}</SheetTitle>
                </SheetHeader>
                <form onSubmit={handleSubmit} className="space-y-6 mt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Service Name</Label>
                            <Input
                                id="name"
                                value={formData.name}
                                onChange={(e) => handleInputChange("name", e.target.value)}
                                className="px-4 py-3"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="category">Category</Label>
                            <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                                <SelectTrigger className="px-4 py-3">
                                    <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Software">Software</SelectItem>
                                    <SelectItem value="Hardware">Hardware</SelectItem>
                                    <SelectItem value="Cloud">Cloud</SelectItem>
                                    <SelectItem value="Network">Network</SelectItem>
                                    <SelectItem value="Security">Security</SelectItem>
                                    <SelectItem value="Other">Other</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="cost">Cost</Label>
                            <Input
                                id="cost"
                                type="number"
                                step="0.01"
                                value={formData.cost}
                                onChange={(e) => handleInputChange("cost", parseFloat(e.target.value) || 0)}
                                className="px-4 py-3"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="billing_cycle">Billing Cycle</Label>
                            <Select value={formData.billing_cycle} onValueChange={(value) => handleInputChange("billing_cycle", value)}>
                                <SelectTrigger className="px-4 py-3">
                                    <SelectValue placeholder="Select billing cycle" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Monthly">Monthly</SelectItem>
                                    <SelectItem value="Quarterly">Quarterly</SelectItem>
                                    <SelectItem value="Annually">Annually</SelectItem>
                                    <SelectItem value="One-time">One-time</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="status">Status</Label>
                            <Select value={formData.status} onValueChange={(value) => handleInputChange("status", value)}>
                                <SelectTrigger className="px-4 py-3">
                                    <SelectValue placeholder="Select status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Active">Active</SelectItem>
                                    <SelectItem value="Inactive">Inactive</SelectItem>
                                    <SelectItem value="Pending">Pending</SelectItem>
                                    <SelectItem value="Discontinued">Discontinued</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="license_type">License Type</Label>
                            <Select value={formData.license_type} onValueChange={(value) => handleInputChange("license_type", value)}>
                                <SelectTrigger className="px-4 py-3">
                                    <SelectValue placeholder="Select license type" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Per User">Per User</SelectItem>
                                    <SelectItem value="Per Device">Per Device</SelectItem>
                                    <SelectItem value="Site License">Site License</SelectItem>
                                    <SelectItem value="Enterprise">Enterprise</SelectItem>
                                    <SelectItem value="Open Source">Open Source</SelectItem>
                                    <SelectItem value="N/A">N/A</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Input
                            id="description"
                            value={formData.description}
                            onChange={(e) => handleInputChange("description", e.target.value)}
                            className="px-4 py-3"
                            placeholder="Enter service description..."
                        />
                    </div>
                    <div className="flex justify-end gap-3 pt-4">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setOpen(false)}
                            disabled={loading}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" disabled={loading}>
                            {loading ? "Updating..." : "Update Service"}
                        </Button>
                    </div>
                </form>
            </SheetContent>
        </Sheet>
    );
}

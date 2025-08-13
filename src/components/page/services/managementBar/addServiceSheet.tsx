"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Plus } from "lucide-react";

export default function AddServiceSheet() {
    const [open, setOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        category: "",
        provider: "",
        description: "",
        cost: "",
        billingCycle: "",
        licenseType: "",
        features: ""
    });

    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // TODO: Implement service creation logic
        console.log("Creating service:", formData);
        setOpen(false);
        setFormData({
            name: "",
            category: "",
            provider: "",
            description: "",
            cost: "",
            billingCycle: "",
            licenseType: "",
            features: ""
        });
    };

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button variant="create">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Service
                </Button>
            </SheetTrigger>
            <SheetContent className="w-[400px] sm:w-[540px]">
                <SheetHeader>
                    <SheetTitle>Add New Service</SheetTitle>
                    <SheetDescription>
                        Create a new service to add to your organization&apos;s service catalog.
                    </SheetDescription>
                </SheetHeader>
                <form onSubmit={handleSubmit} className="space-y-4 mt-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Service Name</Label>
                            <Input
                                id="name"
                                value={formData.name}
                                onChange={(e) => handleInputChange("name", e.target.value)}
                                placeholder="e.g., Cursor Pro"
                                required
                                className="px-4"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="category">Category</Label>
                            <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Development Tools">Development Tools</SelectItem>
                                    <SelectItem value="Cloud Services">Cloud Services</SelectItem>
                                    <SelectItem value="ERP Software">ERP Software</SelectItem>
                                    <SelectItem value="Design Tools">Design Tools</SelectItem>
                                    <SelectItem value="Communication">Communication</SelectItem>
                                    <SelectItem value="Analytics">Analytics</SelectItem>
                                    <SelectItem value="Security">Security</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="provider">Provider</Label>
                            <Input
                                id="provider"
                                value={formData.provider}
                                onChange={(e) => handleInputChange("provider", e.target.value)}
                                placeholder="e.g., Microsoft, AWS"
                                required
                                className="px-4"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="cost">Monthly Cost ($)</Label>
                            <Input
                                id="cost"
                                type="number"
                                value={formData.cost}
                                onChange={(e) => handleInputChange("cost", e.target.value)}
                                placeholder="0"
                                required
                                className="px-4"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="billingCycle">Billing Cycle</Label>
                            <Select value={formData.billingCycle} onValueChange={(value) => handleInputChange("billingCycle", value)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select billing cycle" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Monthly">Monthly</SelectItem>
                                    <SelectItem value="Yearly">Yearly</SelectItem>
                                    <SelectItem value="Per User Per Month">Per User Per Month</SelectItem>
                                    <SelectItem value="One-time">One-time</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="licenseType">License Type</Label>
                            <Select value={formData.licenseType} onValueChange={(value) => handleInputChange("licenseType", value)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select license type" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Named User License">Named User License</SelectItem>
                                    <SelectItem value="Concurrent User License">Concurrent User License</SelectItem>
                                    <SelectItem value="Per Seat">Per Seat</SelectItem>
                                    <SelectItem value="Usage Based">Usage Based</SelectItem>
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
                            placeholder="Brief description of the service"
                            required
                            className="px-4"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="features">Features (comma-separated)</Label>
                        <Input
                            id="features"
                            value={formData.features}
                            onChange={(e) => handleInputChange("features", e.target.value)}
                            placeholder="e.g., Code completion, AI assistance, Git integration"
                            className="px-4"
                        />
                    </div>

                    <div className="flex gap-3 pt-4">
                        <Button type="submit" variant="create" className="flex-1">
                            Create Service
                        </Button>
                        <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                            Cancel
                        </Button>
                    </div>
                </form>
            </SheetContent>
        </Sheet>
    );
}

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Trash2, AlertTriangle } from "lucide-react";
import servicesData from "@/data/services/services.json";
import { Label } from "@/components/ui/label";

export default function DeleteServiceSheet() {
    const [open, setOpen] = useState(false);
    const [selectedServices, setSelectedServices] = useState<Set<string>>(new Set());

    const handleServiceSelection = (serviceId: string, checked: boolean) => {
        const newSelected = new Set(selectedServices);
        if (checked) {
            newSelected.add(serviceId);
        } else {
            newSelected.delete(serviceId);
        }
        setSelectedServices(newSelected);
    };

    const handleDelete = () => {
        // TODO: Implement service deletion logic
        console.log("Deleting services:", Array.from(selectedServices));
        setOpen(false);
        setSelectedServices(new Set());
    };

    const handleSelectAll = (checked: boolean) => {
        if (checked) {
            setSelectedServices(new Set(servicesData.services.map(service => service.id)));
        } else {
            setSelectedServices(new Set());
        }
    };

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button variant="destructive">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Remove Service
                </Button>
            </SheetTrigger>
            <SheetContent className="w-[400px] sm:w-[600px]">
                <SheetHeader>
                    <SheetTitle>Remove Services</SheetTitle>
                    <SheetDescription>
                        Select the services you want to remove from the system. This action cannot be undone.
                    </SheetDescription>
                </SheetHeader>
                
                <div className="mt-6 space-y-4">
                    {/* Select All Checkbox */}
                    <div className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                        <Checkbox
                            id="select-all"
                            checked={selectedServices.size === servicesData.services.length}
                            onCheckedChange={handleSelectAll}
                        />
                        <Label htmlFor="select-all" className="font-medium">
                            Select All Services ({servicesData.services.length})
                        </Label>
                    </div>

                    {/* Service List */}
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                        {servicesData.services.map((service) => (
                            <div key={service.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                                <Checkbox
                                    id={service.id}
                                    checked={selectedServices.has(service.id)}
                                    onCheckedChange={(checked) => 
                                        handleServiceSelection(service.id, checked as boolean)
                                    }
                                />
                                <div className="flex-1">
                                    <Label htmlFor={service.id} className="font-medium cursor-pointer">
                                        {service.name}
                                    </Label>
                                    <div className="text-sm text-gray-600 space-y-1">
                                        <p>{service.provider} • {service.category}</p>
                                        <p>${service.cost} • {service.billingCycle}</p>
                                    </div>
                                </div>
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                    service.status === 'Active' ? 'bg-green-100 text-green-800' :
                                    'bg-red-100 text-red-800'
                                }`}>
                                    {service.status}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Warning Message */}
                    {selectedServices.size > 0 && (
                        <div className="flex items-center gap-2 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                            <AlertTriangle className="h-4 w-4 text-orange-600" />
                            <span className="text-sm text-orange-800">
                                You are about to remove {selectedServices.size} service{selectedServices.size > 1 ? 's' : ''}. 
                                This will also remove all user assignments to these services.
                            </span>
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-4">
                        <Button
                            onClick={handleDelete}
                            disabled={selectedServices.size === 0}
                            variant="destructive"
                            className="flex-1"
                        >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete {selectedServices.size > 0 ? `(${selectedServices.size})` : ''} Services
                        </Button>
                        <Button 
                            type="button" 
                            variant="outline" 
                            onClick={() => setOpen(false)}
                        >
                            Cancel
                        </Button>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
}

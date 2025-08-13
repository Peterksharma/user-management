"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Trash2, AlertTriangle, Loader2 } from "lucide-react";
import { Label } from "@/components/ui/label";
import { supabase } from "@/lib/supabase";

interface Service {
    id: string;
    name: string;
    category: string;
    description: string;
    cost: number;
    billing_cycle: string;
    status: string;
    license_type: string;
}

interface DeleteServiceSheetProps {
    onServiceDeleted: () => void;
}

export default function DeleteServiceSheet({ onServiceDeleted }: DeleteServiceSheetProps) {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [services, setServices] = useState<Service[]>([]);
    const [selectedServices, setSelectedServices] = useState<Set<string>>(new Set());

    // Fetch services when component mounts
    useEffect(() => {
        if (open) {
            fetchServices();
        }
    }, [open]);

    const fetchServices = async () => {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('services')
                .select('*')
                .order('name');

            if (error) throw error;
            setServices(data || []);
        } catch (error) {
            console.error('Error fetching services:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleServiceSelection = (serviceId: string, checked: boolean) => {
        const newSelected = new Set(selectedServices);
        if (checked) {
            newSelected.add(serviceId);
        } else {
            newSelected.delete(serviceId);
        }
        setSelectedServices(newSelected);
    };

    const handleDelete = async () => {
        if (selectedServices.size === 0) return;
        
        setDeleting(true);
        try {
            // Delete services (this will cascade to user_services due to foreign key constraints)
            const { error } = await supabase
                .from('services')
                .delete()
                .in('id', Array.from(selectedServices));

            if (error) throw error;

            // Success - close the sheet and reset
            setSelectedServices(new Set());
            setOpen(false);
            
            // Notify parent component to refresh
            onServiceDeleted();
            
        } catch (error) {
            console.error('Error deleting services:', error);
            // Handle error - show error message to user
        } finally {
            setDeleting(false);
        }
    };

    const handleSelectAll = (checked: boolean) => {
        if (checked) {
            setSelectedServices(new Set(services.map(service => service.id)));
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
            <SheetContent className="w-[500px] sm:w-[700px]">
                <SheetHeader>
                    <SheetTitle>Remove Services</SheetTitle>
                    <SheetDescription>
                        Select the services you want to remove from the system. This action cannot be undone.
                    </SheetDescription>
                </SheetHeader>
                
                <div className="mt-6 space-y-4">
                    {/* Select All Checkbox */}
                    <div className="flex items-center space-x-2 p-4 bg-gray-50 rounded-lg">
                        <Checkbox
                            id="select-all"
                            checked={selectedServices.size === services.length && services.length > 0}
                            onCheckedChange={handleSelectAll}
                        />
                        <Label htmlFor="select-all" className="font-medium">
                            Select All Services ({services.length})
                        </Label>
                    </div>

                    {/* Service List */}
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                        {loading ? (
                            <div className="flex items-center justify-center p-8">
                                <Loader2 className="w-6 h-6 animate-spin text-gray-500" />
                                <span className="ml-2 text-gray-500">Loading services...</span>
                            </div>
                        ) : services.length === 0 ? (
                            <div className="text-center p-8 text-gray-500">
                                No services found
                            </div>
                        ) : (
                            services.map((service) => (
                                <div key={service.id} className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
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
                                            <p>{service.category}</p>
                                            <p>${service.cost} • {service.billing_cycle}</p>
                                        </div>
                                    </div>
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                        service.status === 'Active' ? 'bg-green-100 text-green-800' :
                                        'bg-red-100 text-red-800'
                                    }`}>
                                        {service.status}
                                    </span>
                                </div>
                            ))
                        )}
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
                            disabled={selectedServices.size === 0 || deleting}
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
                                    Delete {selectedServices.size > 0 ? `(${selectedServices.size})` : ''} Services
                                </>
                            )}
                        </Button>
                        <Button 
                            type="button" 
                            variant="outline" 
                            onClick={() => setOpen(false)}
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

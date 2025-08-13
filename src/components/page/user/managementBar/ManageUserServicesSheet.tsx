"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trash2, Plus, Settings, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

interface Service {
    id: string;
    name: string;
    category: string;
    cost: number;
    billing_cycle: string;
    status: string;
}

interface UserService {
    id: string;
    status: string;
    assigned_date: string;
    renewal_date: string;
    notes: string;
    services: Service;
}

interface User {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    user_services?: UserService[];
}

interface ManageUserServicesSheetProps {
    user: User;
    onUserServicesUpdated: () => void;
}

export default function ManageUserServicesSheet({ user, onUserServicesUpdated }: ManageUserServicesSheetProps) {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [services, setServices] = useState<Service[]>([]);
    const [selectedServices, setSelectedServices] = useState<string[]>([]);
    const [newServiceData, setNewServiceData] = useState({
        serviceId: '',
        status: 'Active',
        notes: '',
        renewalDate: ''
    });

    useEffect(() => {
        if (open) {
            fetchServices();
        }
    }, [open]);

    const fetchServices = async () => {
        try {
            const { data, error } = await supabase
                .from('services')
                .select('*')
                .eq('status', 'Active')
                .order('name');

            if (error) throw error;
            setServices(data || []);
        } catch (error) {
            console.error('Error fetching services:', error);
        }
    };

    const handleAddService = async () => {
        if (!newServiceData.serviceId) return;
        
        setLoading(true);
        try {
            const { error } = await supabase
                .from('user_services')
                .insert([{
                    user_id: user.id,
                    service_id: newServiceData.serviceId,
                    status: newServiceData.status,
                    assigned_date: new Date().toISOString(),
                    renewal_date: newServiceData.renewalDate || null,
                    notes: newServiceData.notes || null
                }]);

            if (error) throw error;

            // Reset form
            setNewServiceData({
                serviceId: '',
                status: 'Active',
                notes: '',
                renewalDate: ''
            });

            onUserServicesUpdated();
        } catch (error) {
            console.error('Error adding service:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateUserService = async (userServiceId: string, updates: any) => {
        try {
            const { error } = await supabase
                .from('user_services')
                .update(updates)
                .eq('id', userServiceId);

            if (error) throw error;
            onUserServicesUpdated();
        } catch (error) {
            console.error('Error updating user service:', error);
        }
    };

    const handleRemoveService = async (userServiceId: string) => {
        try {
            const { error } = await supabase
                .from('user_services')
                .delete()
                .eq('id', userServiceId);

            if (error) throw error;
            onUserServicesUpdated();
        } catch (error) {
            console.error('Error removing service:', error);
        }
    };

    const formatDate = (dateString: string) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString();
    };

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button variant="outline" size="sm">
                    <Settings className="w-4 h-4 mr-2" />
                    Manage Services
                </Button>
            </SheetTrigger>
            <SheetContent className="w-[500px] sm:w-[800px] overflow-y-auto">
                <SheetHeader>
                    <SheetTitle>Manage Services for {user.first_name} {user.last_name}</SheetTitle>
                    <SheetDescription>
                        Add, update, or remove service assignments for this user.
                    </SheetDescription>
                </SheetHeader>
                
                <div className="mt-6 space-y-6">
                    {/* Add New Service */}
                    <div className="bg-gray-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-lg mb-3">Add New Service</h4>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="serviceId" className="text-sm font-medium">Service</Label>
                                <Select value={newServiceData.serviceId} onValueChange={(value) => setNewServiceData(prev => ({ ...prev, serviceId: value }))}>
                                    <SelectTrigger className="px-4 py-3">
                                        <SelectValue placeholder="Select service" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {services.map((service) => (
                                            <SelectItem key={service.id} value={service.id}>
                                                {service.name} - ${service.cost}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="status" className="text-sm font-medium">Status</Label>
                                <Select value={newServiceData.status} onValueChange={(value) => setNewServiceData(prev => ({ ...prev, status: value }))}>
                                    <SelectTrigger className="px-4 py-3">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Active">Active</SelectItem>
                                        <SelectItem value="Inactive">Inactive</SelectItem>
                                        <SelectItem value="Pending">Pending</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mt-4">
                            <div className="space-y-2">
                                <Label htmlFor="renewalDate" className="text-sm font-medium">Renewal Date</Label>
                                <Input
                                    id="renewalDate"
                                    type="date"
                                    value={newServiceData.renewalDate}
                                    onChange={(e) => setNewServiceData(prev => ({ ...prev, renewalDate: e.target.value }))}
                                    className="px-4 py-3"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="notes" className="text-sm font-medium">Notes</Label>
                                <Input
                                    id="notes"
                                    value={newServiceData.notes}
                                    onChange={(e) => setNewServiceData(prev => ({ ...prev, notes: e.target.value }))}
                                    placeholder="Optional notes"
                                    className="px-4 py-3"
                                />
                            </div>
                        </div>
                        <Button 
                            onClick={handleAddService} 
                            disabled={!newServiceData.serviceId || loading}
                            className="mt-4"
                        >
                            {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Plus className="w-4 h-4 mr-2" />}
                            Add Service
                        </Button>
                    </div>

                    {/* Current Services */}
                    <div>
                        <h4 className="font-semibold text-lg mb-3">Current Services ({user.user_services?.length || 0})</h4>
                        {user.user_services && user.user_services.length > 0 ? (
                            <div className="space-y-3">
                                {user.user_services.map((userService) => (
                                    <div key={userService.id} className="border rounded-lg p-4 bg-white">
                                        <div className="flex justify-between items-start mb-3">
                                            <div>
                                                <h5 className="font-medium text-gray-800">{userService.services.name}</h5>
                                                <p className="text-sm text-gray-600">{userService.services.category} • ${userService.services.cost}</p>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Select 
                                                    value={userService.status} 
                                                    onValueChange={(value) => handleUpdateUserService(userService.id, { status: value })}
                                                >
                                                    <SelectTrigger className="w-32">
                                                        <SelectValue />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="Active">Active</SelectItem>
                                                        <SelectItem value="Inactive">Inactive</SelectItem>
                                                        <SelectItem value="Pending">Pending</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                                <Button
                                                    variant="destructive"
                                                    size="sm"
                                                    onClick={() => handleRemoveService(userService.id)}
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                                            <div>
                                                <span className="font-medium text-gray-600">Status:</span>
                                                <p>{userService.status}</p>
                                            </div>
                                            <div>
                                                <span className="font-medium text-gray-600">Assigned:</span>
                                                <p>{formatDate(userService.assigned_date)}</p>
                                            </div>
                                            <div>
                                                <span className="font-medium text-gray-600">Renewal:</span>
                                                <p>{formatDate(userService.renewal_date)}</p>
                                            </div>
                                            <div>
                                                <span className="font-medium text-gray-600">Billing:</span>
                                                <p>{userService.services.billing_cycle}</p>
                                            </div>
                                        </div>
                                        {userService.notes && (
                                            <div className="mt-3 pt-3 border-t">
                                                <span className="font-medium text-gray-600 text-sm">Notes:</span>
                                                <p className="text-sm">{userService.notes}</p>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-500 text-center py-8">No services assigned to this user</p>
                        )}
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
}

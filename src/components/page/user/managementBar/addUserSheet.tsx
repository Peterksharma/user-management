"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

interface Service {
    id: string;
    name: string;
    category: string;
    cost: number;
    billing_cycle: string;
}

interface AddUserSheetProps {
    onUserCreated: () => void;
}

export default function AddUserSheet({ onUserCreated }: AddUserSheetProps) {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [services, setServices] = useState<Service[]>([]);
    const [selectedServices, setSelectedServices] = useState<string[]>([]);
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        department: "",
        jobTitle: "",
        role: "User",
        status: "Active"
    });

    // Fetch services when component mounts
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

    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleServiceToggle = (serviceId: string) => {
        setSelectedServices(prev => 
            prev.includes(serviceId) 
                ? prev.filter(id => id !== serviceId)
                : [...prev, serviceId]
        );
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Create the user first
            const { data: userData, error: userError } = await supabase
                .from('users')
                .insert([{
                    first_name: formData.firstName,
                    last_name: formData.lastName,
                    email: formData.email,
                    phone: formData.phone,
                    department: formData.department,
                    job_title: formData.jobTitle,
                    role: formData.role,
                    status: formData.status
                }])
                .select()
                .single();

            if (userError) throw userError;

            // If services are selected, create user-service relationships
            if (selectedServices.length > 0 && userData) {
                const userServiceData = selectedServices.map(serviceId => ({
                    user_id: userData.id,
                    service_id: serviceId,
                    status: 'Active',
                    assigned_date: new Date().toISOString(),
                    notes: 'Assigned during user creation'
                }));

                const { error: userServiceError } = await supabase
                    .from('user_services')
                    .insert(userServiceData);

                if (userServiceError) throw userServiceError;
            }

            // Success - close the sheet and reset form
            setOpen(false);
            resetForm();
            
            // Notify parent component to refresh the user list
            onUserCreated();
            
        } catch (error) {
            console.error('Error creating user:', error);
            // Handle error - show error message to user
        } finally {
            setLoading(false);
        }
    };

    const resetForm = () => {
        setFormData({
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            department: "",
            jobTitle: "",
            role: "User",
            status: "Active"
        });
        setSelectedServices([]);
    };

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button variant="create">
                    <Plus className="w-4 h-4 mr-2" />
                    Add User
                </Button>
            </SheetTrigger>
            <SheetContent className="w-[500px] sm:w-[700px] overflow-y-auto">
                <SheetHeader>
                    <SheetTitle>Add New User</SheetTitle>
                    <SheetDescription>
                        Fill in the details below to create a new user account.
                    </SheetDescription>
                </SheetHeader>
                <form onSubmit={handleSubmit} className="space-y-6 mt-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="firstName">First Name</Label>
                            <Input
                                id="firstName"
                                value={formData.firstName}
                                onChange={(e) => handleInputChange("firstName", e.target.value)}
                                placeholder="Enter first name"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="lastName">Last Name</Label>
                            <Input
                                id="lastName"
                                value={formData.lastName}
                                onChange={(e) => handleInputChange("lastName", e.target.value)}
                                placeholder="Enter last name"
                                required
                            />
                        </div>
                    </div>
                    
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleInputChange("email", e.target.value)}
                            placeholder="Enter email address"
                            required
                        />
                    </div>
                    
                    <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input
                            id="phone"
                            value={formData.phone}
                            onChange={(e) => handleInputChange("phone", e.target.value)}
                            placeholder="Enter phone number"
                        />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="department">Department</Label>
                            <Select value={formData.department} onValueChange={(value) => handleInputChange("department", value)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select department" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Engineering">Engineering</SelectItem>
                                    <SelectItem value="Design">Design</SelectItem>
                                    <SelectItem value="Marketing">Marketing</SelectItem>
                                    <SelectItem value="Sales">Sales</SelectItem>
                                    <SelectItem value="Human Resources">Human Resources</SelectItem>
                                    <SelectItem value="IT">IT</SelectItem>
                                    <SelectItem value="Operations">Operations</SelectItem>
                                    <SelectItem value="Customer Success">Customer Success</SelectItem>
                                    <SelectItem value="Data Analytics">Data Analytics</SelectItem>
                                    <SelectItem value="DevOps">DevOps</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="jobTitle">Job Title</Label>
                            <Input
                                id="jobTitle"
                                value={formData.jobTitle}
                                onChange={(e) => handleInputChange("jobTitle", e.target.value)}
                                placeholder="Enter job title"
                                required
                            />
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="role">Role</Label>
                            <Select value={formData.role} onValueChange={(value) => handleInputChange("role", value)}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="User">User</SelectItem>
                                    <SelectItem value="Admin">Admin</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="status">Status</Label>
                            <Select value={formData.status} onValueChange={(value) => handleInputChange("status", value)}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Active">Active</SelectItem>
                                    <SelectItem value="Inactive">Inactive</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    {/* Services Assignment Section */}
                    <div className="space-y-3">
                        <Label>Assign Services</Label>
                        <div className="max-h-48 overflow-y-auto border rounded-md p-4">
                            {services.length === 0 ? (
                                <p className="text-sm text-gray-500">Loading services...</p>
                            ) : (
                                <div className="grid grid-cols-1 gap-3">
                                    {services.map((service) => (
                                        <div key={service.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                                            <Checkbox
                                                id={service.id}
                                                checked={selectedServices.includes(service.id)}
                                                onCheckedChange={() => handleServiceToggle(service.id)}
                                            />
                                            <div className="flex-1 min-w-0">
                                                <div className="flex justify-between items-start">
                                                    <div className="min-w-0 flex-1">
                                                        <Label htmlFor={service.id} className="cursor-pointer">
                                                            <div className="font-medium text-gray-900 truncate">{service.name}</div>
                                                            <div className="text-sm text-gray-500">{service.category}</div>
                                                        </Label>
                                                    </div>
                                                    <div className="text-right ml-4 flex-shrink-0">
                                                        <div className="font-semibold text-blue-600">${service.cost}</div>
                                                        <div className="text-xs text-gray-500 capitalize">{service.billing_cycle}</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-500">
                                Selected: <span className="font-medium text-blue-600">{selectedServices.length}</span> service(s)
                            </span>
                            {selectedServices.length > 0 && (
                                <span className="text-green-600 font-medium">
                                    ✓ Services will be assigned
                                </span>
                            )}
                        </div>
                    </div>
                    
                    <div className="flex gap-3 pt-4">
                        <Button 
                            type="submit" 
                            variant="create" 
                            className="flex-1"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    Creating...
                                </>
                            ) : (
                                'Create User'
                            )}
                        </Button>
                        <Button 
                            type="button" 
                            variant="outline" 
                            onClick={() => setOpen(false)} 
                            className="flex-1"
                            disabled={loading}
                        >
                            Cancel
                        </Button>
                    </div>
                </form>
            </SheetContent>
        </Sheet>
    );
}

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Loader2 } from "lucide-react";
import { createAlert, type CreateAlertData } from "@/lib/alertService";

interface CreateAlertSheetProps {
    onAlertCreated: () => void;
}

export default function CreateAlertSheet({ onAlertCreated }: CreateAlertSheetProps) {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState<CreateAlertData>({
        type: 'info',
        title: '',
        message: '',
        priority: 'Medium'
    });

    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            await createAlert(formData);
            setOpen(false);
            resetForm();
            onAlertCreated();
        } catch (error) {
            console.error('Error creating alert:', error);
        } finally {
            setLoading(false);
        }
    };

    const resetForm = () => {
        setFormData({
            type: 'info',
            title: '',
            message: '',
            priority: 'Medium'
        });
    };

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button variant="create">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Alert
                </Button>
            </SheetTrigger>
            <SheetContent className="w-[500px] sm:w-[700px] overflow-y-auto">
                <SheetHeader>
                    <SheetTitle>Create New Alert</SheetTitle>
                    <SheetDescription>
                        Create a new system alert or notification.
                    </SheetDescription>
                </SheetHeader>
                <form onSubmit={handleSubmit} className="space-y-6 mt-6">
                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-3">
                            <Label htmlFor="type" className="text-sm font-medium">Alert Type</Label>
                            <Select value={formData.type} onValueChange={(value) => handleInputChange("type", value)}>
                                <SelectTrigger className="px-4 py-3">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="info">Info</SelectItem>
                                    <SelectItem value="warning">Warning</SelectItem>
                                    <SelectItem value="error">Error</SelectItem>
                                    <SelectItem value="success">Success</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-3">
                            <Label htmlFor="priority" className="text-sm font-medium">Priority</Label>
                            <Select value={formData.priority} onValueChange={(value) => handleInputChange("priority", value)}>
                                <SelectTrigger className="px-4 py-3">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Low">Low</SelectItem>
                                    <SelectItem value="Medium">Medium</SelectItem>
                                    <SelectItem value="High">High</SelectItem>
                                    <SelectItem value="Critical">Critical</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    
                    <div className="space-y-3">
                        <Label htmlFor="title" className="text-sm font-medium">Alert Title</Label>
                        <Input
                            id="title"
                            value={formData.title}
                            onChange={(e) => handleInputChange("title", e.target.value)}
                            placeholder="Enter alert title"
                            required
                            className="px-4 py-3"
                        />
                    </div>
                    
                    <div className="space-y-3">
                        <Label htmlFor="message" className="text-sm font-medium">Alert Message</Label>
                        <Textarea
                            id="message"
                            value={formData.message}
                            onChange={(e) => handleInputChange("message", e.target.value)}
                            placeholder="Enter detailed alert message"
                            required
                            className="px-4 py-3 min-h-[120px]"
                        />
                    </div>

                    <div className="flex gap-3 pt-4">
                        <Button type="submit" variant="create" className="flex-1" disabled={loading}>
                            {loading ? (
                                <>
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    Creating...
                                </>
                            ) : (
                                'Create Alert'
                            )}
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

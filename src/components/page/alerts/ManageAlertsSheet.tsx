"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash2, Settings, Loader2, CheckCircle, XCircle } from "lucide-react";
import { Label } from "@/components/ui/label";
import { getAlerts, markAsRead, markAllAsRead, deleteAlert, updateAlert, type Alert } from "@/lib/alertService";
import { supabase } from "@/lib/supabase";

interface ManageAlertsSheetProps {
    onAlertUpdated: () => void;
}

export default function ManageAlertsSheet({ onAlertUpdated }: ManageAlertsSheetProps) {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [updating, setUpdating] = useState(false);
    const [alerts, setAlerts] = useState<Alert[]>([]);
    const [selectedAlerts, setSelectedAlerts] = useState<Set<string>>(new Set());
    const [bulkAction, setBulkAction] = useState<string>("");

    // Set up real-time subscriptions
    useEffect(() => {
        if (open) {
            fetchAlerts();

            // Subscribe to real-time changes on the alerts table
            const alertsSubscription = supabase
                .channel('manage-alerts-changes')
                .on(
                    'postgres_changes',
                    {
                        event: '*',
                        schema: 'public',
                        table: 'alerts'
                    },
                    (payload: any) => {
                        console.log('Manage alerts change detected:', payload);
                        
                        if (payload.eventType === 'INSERT') {
                            // New alert created
                            const newAlert = payload.new as Alert;
                            setAlerts(prev => [newAlert, ...prev]);
                        } else if (payload.eventType === 'UPDATE') {
                            // Alert updated (e.g., marked as read, priority changed)
                            const updatedAlert = payload.new as Alert;
                            setAlerts(prev => prev.map(alert => 
                                alert.id === updatedAlert.id ? updatedAlert : alert
                            ));
                        } else if (payload.eventType === 'DELETE') {
                            // Alert deleted
                            const deletedAlert = payload.old as Alert;
                            setAlerts(prev => prev.filter(alert => alert.id !== deletedAlert.id));
                        }
                    }
                )
                .subscribe();

            // Cleanup subscription when sheet closes
            return () => {
                supabase.removeChannel(alertsSubscription);
            };
        }
    }, [open]);

    const fetchAlerts = async () => {
        try {
            setLoading(true);
            const data = await getAlerts({ orderBy: 'created_at', orderDirection: 'desc' });
            setAlerts(data);
        } catch (error) {
            console.error('Error fetching alerts:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAlertSelection = (alertId: string, checked: boolean) => {
        const newSelected = new Set(selectedAlerts);
        if (checked) {
            newSelected.add(alertId);
        } else {
            newSelected.delete(alertId);
        }
        setSelectedAlerts(newSelected);
    };

    const handleSelectAll = (checked: boolean) => {
        if (checked) {
            setSelectedAlerts(new Set(alerts.map(alert => alert.id)));
        } else {
            setSelectedAlerts(new Set());
        }
    };

    const handleBulkAction = async () => {
        if (selectedAlerts.size === 0 || !bulkAction) return;
        
        setUpdating(true);
        try {
            const alertIds = Array.from(selectedAlerts);
            
            switch (bulkAction) {
                case 'mark-read':
                    await Promise.all(alertIds.map(id => markAsRead(id)));
                    break;
                case 'mark-unread':
                    await Promise.all(alertIds.map(id => updateAlert(id, { read: false })));
                    break;
                case 'delete':
                    await Promise.all(alertIds.map(id => deleteAlert(id)));
                    break;
            }
            
            setSelectedAlerts(new Set());
            setBulkAction("");
            fetchAlerts();
            onAlertUpdated();
        } catch (error) {
            console.error('Error performing bulk action:', error);
        } finally {
            setUpdating(false);
        }
    };

    const handlePriorityChange = async (alertId: string, newPriority: string) => {
        try {
            await updateAlert(alertId, { priority: newPriority as Alert['priority'] });
            fetchAlerts();
            onAlertUpdated();
        } catch (error) {
            console.error('Error updating alert priority:', error);
        }
    };

    const getAlertIcon = (type: Alert['type']) => {
        switch (type) {
            case 'info': return <div className="w-3 h-3 bg-blue-500 rounded-full" />;
            case 'warning': return <div className="w-3 h-3 bg-yellow-500 rounded-full" />;
            case 'error': return <div className="w-3 h-3 bg-red-500 rounded-full" />;
            case 'success': return <div className="w-3 h-3 bg-green-500 rounded-full" />;
            default: return <div className="w-3 h-3 bg-gray-500 rounded-full" />;
        }
    };

    const getPriorityColor = (priority: Alert['priority']) => {
        switch (priority) {
            case 'Low': return 'bg-gray-100 text-gray-800';
            case 'Medium': return 'bg-blue-100 text-blue-800';
            case 'High': return 'bg-orange-100 text-orange-800';
            case 'Critical': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button variant="outline">
                    <Settings className="w-4 h-4 mr-2" />
                    Manage Alerts
                </Button>
            </SheetTrigger>
            <SheetContent className="w-[500px] sm:w-[800px] overflow-y-auto">
                <SheetHeader>
                    <SheetTitle>Manage Alerts</SheetTitle>
                    <SheetDescription>
                        View, update, and manage system alerts.
                    </SheetDescription>
                </SheetHeader>
                
                <div className="mt-6 space-y-4">
                    {/* Bulk Actions */}
                    <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-2">
                            <Checkbox
                                id="select-all"
                                checked={selectedAlerts.size === alerts.length && alerts.length > 0}
                                onCheckedChange={handleSelectAll}
                            />
                            <Label htmlFor="select-all" className="font-medium">
                                Select All ({alerts.length})
                            </Label>
                        </div>
                        
                        {selectedAlerts.size > 0 && (
                            <div className="flex items-center gap-2">
                                <Select value={bulkAction} onValueChange={setBulkAction}>
                                    <SelectTrigger className="w-40">
                                        <SelectValue placeholder="Bulk action..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="mark-read">Mark as Read</SelectItem>
                                        <SelectItem value="mark-unread">Mark as Unread</SelectItem>
                                        <SelectItem value="delete">Delete</SelectItem>
                                    </SelectContent>
                                </Select>
                                <Button 
                                    onClick={handleBulkAction} 
                                    disabled={!bulkAction || updating}
                                    size="sm"
                                >
                                    {updating ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Apply'}
                                </Button>
                            </div>
                        )}
                    </div>

                    {/* Alerts List */}
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                        {loading ? (
                            <div className="flex items-center justify-center p-8">
                                <Loader2 className="w-6 h-6 animate-spin text-gray-500" />
                                <span className="ml-2 text-gray-500">Loading alerts...</span>
                            </div>
                        ) : alerts.length === 0 ? (
                            <div className="text-center p-8 text-gray-500">No alerts found</div>
                        ) : (
                            alerts.map((alert) => (
                                <div key={alert.id} className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                                    <Checkbox
                                        id={alert.id}
                                        checked={selectedAlerts.has(alert.id)}
                                        onCheckedChange={(checked) => handleAlertSelection(alert.id, checked as boolean)}
                                    />
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-center space-x-2">
                                                {getAlertIcon(alert.type)}
                                                <div>
                                                    <p className="font-medium text-gray-900">{alert.title}</p>
                                                    <p className="text-sm text-gray-600">{alert.message}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(alert.priority)}`}>
                                                    {alert.priority}
                                                </span>
                                                {alert.read ? (
                                                    <CheckCircle className="w-4 h-4 text-green-600" />
                                                ) : (
                                                    <XCircle className="w-4 h-4 text-red-600" />
                                                )}
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between mt-2">
                                            <span className="text-xs text-gray-500">
                                                {new Date(alert.created_at).toLocaleDateString()}
                                            </span>
                                            <div className="flex items-center space-x-2">
                                                <Select 
                                                    value={alert.priority} 
                                                    onValueChange={(value) => handlePriorityChange(alert.id, value)}
                                                >
                                                    <SelectTrigger className="w-24 h-8 text-xs">
                                                        <SelectValue />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="Low">Low</SelectItem>
                                                        <SelectItem value="Medium">Medium</SelectItem>
                                                        <SelectItem value="High">High</SelectItem>
                                                        <SelectItem value="Critical">Critical</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={async () => {
                                                        await markAsRead(alert.id);
                                                        fetchAlerts();
                                                        onAlertUpdated();
                                                    }}
                                                    disabled={alert.read}
                                                >
                                                    {alert.read ? 'Read' : 'Mark Read'}
                                                </Button>
                                                <Button
                                                    variant="destructive"
                                                    size="sm"
                                                    onClick={async () => {
                                                        await deleteAlert(alert.id);
                                                        fetchAlerts();
                                                        onAlertUpdated();
                                                    }}
                                                >
                                                    <Trash2 className="w-3 h-3" />
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
}

"use client";

import { useState } from "react";
import { Bell, AlertTriangle, Info, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import alertsData from "@/data/alerts/alerts.json";

interface Alert {
    id: string;
    type: 'info' | 'warning' | 'error' | 'success';
    title: string;
    message: string;
    timestamp: string;
    read: boolean;
}

interface AlertFeedProps {
    variant?: 'dropdown' | 'full';
    maxHeight?: string;
    showHeader?: boolean;
    showFooter?: boolean;
}

export default function AlertFeed({ 
    variant = 'dropdown', 
    maxHeight = 'max-h-96',
    showHeader = true,
    showFooter = true 
}: AlertFeedProps) {
    const [alerts, setAlerts] = useState<Alert[]>(alertsData.alerts as Alert[]);

    const unreadCount = alerts.filter(alert => !alert.read).length;

    const markAsRead = (alertId: string) => {
        setAlerts(prev => prev.map(alert => 
            alert.id === alertId ? { ...alert, read: true } : alert
        ));
    };

    const markAllAsRead = () => {
        setAlerts(prev => prev.map(alert => ({ ...alert, read: true })));
    };

    const getAlertIcon = (type: Alert['type']) => {
        switch (type) {
            case 'info':
                return <Info className="h-4 w-4 text-blue-500" />;
            case 'warning':
                return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
            case 'error':
                return <AlertTriangle className="h-4 w-4 text-red-500" />;
            case 'success':
                return <CheckCircle className="h-4 w-4 text-green-500" />;
            default:
                return <Info className="h-4 w-4 text-blue-500" />;
        }
    };

    const getAlertBadgeColor = (type: Alert['type']) => {
        switch (type) {
            case 'info':
                return 'bg-blue-100 text-blue-800';
            case 'warning':
                return 'bg-yellow-100 text-yellow-800';
            case 'error':
                return 'bg-red-100 text-red-800';
            case 'success':
                return 'bg-green-100 text-green-800';
            default:
                return 'bg-blue-100 text-blue-800';
        }
    };

    const formatTimestamp = (timestamp: string) => {
        const date = new Date(timestamp);
        const now = new Date();
        const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
        
        if (diffInHours < 1) return 'Just now';
        if (diffInHours < 24) return `${diffInHours}h ago`;
        return date.toLocaleDateString();
    };

    const containerClasses = variant === 'dropdown' 
        ? 'absolute right-0 top-12 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-50'
        : 'w-full bg-white border border-gray-200 rounded-lg shadow-sm';

    return (
        <div className={containerClasses}>
            {/* Header */}
            {showHeader && (
                <div className="flex items-center justify-between p-4 border-b border-gray-200">
                    <h3 className="font-semibold text-gray-900">Alerts</h3>
                    <div className="flex items-center gap-2">
                        {unreadCount > 0 && (
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={markAllAsRead}
                                className="text-xs text-blue-600 hover:text-blue-800"
                            >
                                Mark all read
                            </Button>
                        )}
                    </div>
                </div>
            )}

            {/* Alerts List */}
            <div className={`overflow-y-auto ${maxHeight}`}>
                {alerts.length === 0 ? (
                    <div className="p-6 text-center text-gray-500">
                        <Bell className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                        <p>No alerts at the moment</p>
                    </div>
                ) : (
                    <div className="divide-y divide-gray-200">
                        {alerts.map((alert) => (
                            <div
                                key={alert.id}
                                className={`p-4 hover:bg-gray-50 transition-colors ${
                                    !alert.read ? 'bg-blue-50' : ''
                                }`}
                            >
                                <div className="flex items-start gap-3">
                                    {getAlertIcon(alert.type)}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between mb-1">
                                            <h4 className="font-medium text-gray-900 text-sm">
                                                {alert.title}
                                            </h4>
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getAlertBadgeColor(alert.type)}`}>
                                                {alert.type}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-600 mb-2">
                                            {alert.message}
                                        </p>
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs text-gray-500">
                                                {formatTimestamp(alert.timestamp)}
                                            </span>
                                            {!alert.read && (
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => markAsRead(alert.id)}
                                                    className="text-xs text-blue-600 hover:text-blue-800 p-1 h-6"
                                                >
                                                    Mark read
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Footer */}
            {showFooter && alerts.length > 0 && (
                <div className="p-3 border-t border-gray-200 bg-gray-50">
                    <Button
                        variant="ghost"
                        size="sm"
                        className="w-full text-sm text-gray-600 hover:text-gray-800"
                    >
                        View all alerts
                    </Button>
                </div>
            )}
        </div>
    );
}

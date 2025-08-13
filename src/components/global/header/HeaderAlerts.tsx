"use client";

import { useState } from "react";
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import AlertFeed from "@/components/global/alerts/AlertFeed";
import alertsData from "@/data/alerts/alerts.json";

interface Alert {
    id: string;
    type: string;
    title: string;
    message: string;
    timestamp: string;
    read: boolean;
}

export default function HeaderAlerts() {
    const [isOpen, setIsOpen] = useState(false);
    const unreadCount = alertsData.alerts.filter((alert: Alert) => !alert.read).length;

    return (
        <div className="relative">
            {/* Alert Icon Button */}
            <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(!isOpen)}
                className="relative p-2 h-9 w-9"
            >
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center font-medium">
                        {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                )}
            </Button>

            {/* Alerts Dropdown */}
            {isOpen && (
                <>
                    <AlertFeed variant="dropdown" />
                    {/* Backdrop to close when clicking outside */}
                    <div 
                        className="fixed inset-0 z-40" 
                        onClick={() => setIsOpen(false)}
                    />
                </>
            )}
        </div>
    );
}
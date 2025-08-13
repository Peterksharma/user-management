"use client";

import { useState, useEffect } from "react";
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import AlertFeed from "@/components/page/alerts/global/AlertFeed";
import { getUnreadCount } from "@/lib/alertService";
import { supabase } from "@/lib/supabase";

export default function HeaderAlerts() {
    const [isOpen, setIsOpen] = useState(false);
    const [unreadCount, setUnreadCount] = useState(0);

    // Set up real-time subscription for unread count
    useEffect(() => {
        const fetchUnreadCount = async () => {
            try {
                const count = await getUnreadCount();
                setUnreadCount(count);
            } catch (error) {
                console.error('Error fetching unread count:', error);
            }
        };

        // Initial fetch
        fetchUnreadCount();

        // Subscribe to real-time changes on the alerts table
        const alertsSubscription = supabase
            .channel('header-alerts-changes')
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'alerts'
                },
                async (payload) => {
                    // Update unread count when alerts change
                    await fetchUnreadCount();
                }
            )
            .subscribe();

        // Cleanup subscription on unmount
        return () => {
            supabase.removeChannel(alertsSubscription);
        };
    }, []);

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
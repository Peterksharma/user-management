"use client";

import { useState, useCallback } from "react";
import AlertFeed from "@/components/page/alerts/global/AlertFeed";
import AlertsFilterBar from "@/components/page/alerts/AlertsFilterBar";
import AlertsManagementBar from "@/components/page/alerts/AlertsManagementBar";

interface AlertFilters {
    search: string;
    type: string;
    priority: string;
    readStatus: string;
}

export default function Alerts() {
    const [filters, setFilters] = useState<AlertFilters>({
        search: "",
        type: "all",
        priority: "all",
        readStatus: "all"
    });

    const handleFiltersChange = (newFilters: AlertFilters) => {
        setFilters(newFilters);
    };

    const handleAlertCreated = useCallback(() => {
        // Refresh the alert feed when a new alert is created
        // This will be handled by the AlertFeed component
    }, []);

    const handleAlertUpdated = useCallback(() => {
        // Refresh the alert feed when alerts are updated
        // This will be handled by the AlertFeed component
    }, []);

    return (
        <div className="p-8 space-y-8">
            <div className="text-center space-y-4">
                <h1 className="text-3xl font-bold text-gray-900">System Alerts</h1>
                <p className="text-gray-600">Monitor and manage all system alerts and notifications</p>
            </div>
            
            <AlertsManagementBar 
                onAlertCreated={handleAlertCreated} 
                onAlertUpdated={handleAlertUpdated} 
            />
            
            <AlertsFilterBar onFiltersChange={handleFiltersChange} />
            
            <AlertFeed 
                variant="full" 
                maxHeight="max-h-[calc(100vh-400px)]"
                showHeader={true}
                showFooter={true}
                showUnreadOnly={filters.showUnreadOnly}
            />
        </div>
    );
}
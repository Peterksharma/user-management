"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Search, X } from "lucide-react";

interface AlertFilters {
    search: string;
    type: string;
    priority: string;
    showUnreadOnly: boolean;
}

interface AlertsFilterBarProps {
    onFiltersChange: (filters: AlertFilters) => void;
}

export default function AlertsFilterBar({ onFiltersChange }: AlertsFilterBarProps) {
    const [filters, setFilters] = useState<AlertFilters>({
        search: "",
        type: "all",
        priority: "all",
        showUnreadOnly: false
    });

    const handleFilterChange = (field: string, value: string | boolean) => {
        const newFilters = { ...filters, [field]: value };
        setFilters(newFilters);
        onFiltersChange(newFilters);
    };

    const clearFilters = () => {
        const clearedFilters = {
            search: "",
            type: "all",
            priority: "all",
            showUnreadOnly: false
        };
        setFilters(clearedFilters);
        onFiltersChange(clearedFilters);
    };

    const hasActiveFilters = Object.entries(filters).some(([key, value]) => 
        key === 'search' ? value !== "" : 
        key === 'showUnreadOnly' ? value === true :
        value !== "all"
    );

    return (
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6 shadow-sm">
            <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center">
                {/* Search Input */}
                <div className="flex-1 min-w-0">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                            placeholder="Search alerts by title or message..."
                            value={filters.search}
                            onChange={(e) => handleFilterChange("search", e.target.value)}
                            className="pl-10 px-4 py-3"
                        />
                    </div>
                </div>

                {/* Type Filter */}
                <div className="w-full lg:w-40">
                    <Select value={filters.type} onValueChange={(value) => handleFilterChange("type", value)}>
                        <SelectTrigger className="px-4 py-3">
                            <SelectValue placeholder="All Types" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Types</SelectItem>
                            <SelectItem value="info">Info</SelectItem>
                            <SelectItem value="warning">Warning</SelectItem>
                            <SelectItem value="error">Error</SelectItem>
                            <SelectItem value="success">Success</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* Priority Filter */}
                <div className="w-full lg:w-40">
                    <Select value={filters.priority} onValueChange={(value) => handleFilterChange("priority", value)}>
                        <SelectTrigger className="px-4 py-3">
                            <SelectValue placeholder="All Priorities" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Priorities</SelectItem>
                            <SelectItem value="Low">Low</SelectItem>
                            <SelectItem value="Medium">Medium</SelectItem>
                            <SelectItem value="High">High</SelectItem>
                            <SelectItem value="Critical">Critical</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* Unread Only Toggle */}
                <div className="flex items-center space-x-3">
                    <Label htmlFor="unread-only" className="text-sm font-medium">
                        All Alerts
                    </Label>
                    <Switch
                        id="unread-only"
                        checked={filters.showUnreadOnly}
                        onCheckedChange={(checked: boolean) => handleFilterChange("showUnreadOnly", checked)}
                    />
                    <Label htmlFor="unread-only" className="text-sm font-medium">
                        Unread
                    </Label>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 w-full lg:w-auto">
                    <Button
                        variant="outline"
                        onClick={clearFilters}
                        disabled={!hasActiveFilters}
                        className="px-4 py-2"
                    >
                        <X className="w-4 h-4 mr-2" />
                        Clear
                    </Button>
                </div>
            </div>
        </div>
    );
}

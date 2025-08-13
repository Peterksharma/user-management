"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, X } from "lucide-react";

interface FilterState {
    search: string;
    category: string;
    provider: string;
    status: string;
    costRange: string;
}

interface FilterBarProps {
    onFiltersChange?: (filters: FilterState) => void;
}

export default function FilterBar({ onFiltersChange }: FilterBarProps) {
    const [filters, setFilters] = useState<FilterState>({
        search: "",
        category: "all",
        provider: "all",
        status: "all",
        costRange: "all"
    });

    const handleFilterChange = (field: string, value: string) => {
        const newFilters = { ...filters, [field]: value };
        setFilters(newFilters);
        onFiltersChange?.(newFilters);
    };

    const clearFilters = () => {
        const clearedFilters = {
            search: "",
            category: "all",
            provider: "all",
            status: "all",
            costRange: "all"
        };
        setFilters(clearedFilters);
        onFiltersChange?.(clearedFilters);
    };

    const hasActiveFilters = Object.entries(filters).some(([key, value]) => 
        key === 'search' ? value !== "" : value !== "all"
    );

    return (
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6 shadow-sm">
            <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center">
                {/* Search Input */}
                <div className="flex-1 min-w-0">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                            placeholder="Search services by name, description, or provider..."
                            value={filters.search}
                            onChange={(e) => handleFilterChange("search", e.target.value)}
                            className="pl-10"
                        />
                    </div>
                </div>

                {/* Category Filter */}
                <div className="w-full lg:w-40">
                    <Select value={filters.category} onValueChange={(value) => handleFilterChange("category", value)}>
                        <SelectTrigger>
                            <SelectValue placeholder="All Categories" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Categories</SelectItem>
                            <SelectItem value="Development Tools">Development Tools</SelectItem>
                            <SelectItem value="Cloud Services">Cloud Services</SelectItem>
                            <SelectItem value="ERP Software">ERP Software</SelectItem>
                            <SelectItem value="Design Tools">Design Tools</SelectItem>
                            <SelectItem value="Communication">Communication</SelectItem>
                            <SelectItem value="Analytics">Analytics</SelectItem>
                            <SelectItem value="Security">Security</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* Provider Filter */}
                <div className="w-full lg:w-40">
                    <Select value={filters.provider} onValueChange={(value) => handleFilterChange("provider", value)}>
                        <SelectTrigger>
                            <SelectValue placeholder="All Providers" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Providers</SelectItem>
                            <SelectItem value="Microsoft">Microsoft</SelectItem>
                            <SelectItem value="AWS">AWS</SelectItem>
                            <SelectItem value="Google">Google</SelectItem>
                            <SelectItem value="Adobe">Adobe</SelectItem>
                            <SelectItem value="Figma">Figma</SelectItem>
                            <SelectItem value="Slack">Slack</SelectItem>
                            <SelectItem value="Zoom">Zoom</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* Status Filter */}
                <div className="w-full lg:w-40">
                    <Select value={filters.status} onValueChange={(value) => handleFilterChange("status", value)}>
                        <SelectTrigger>
                            <SelectValue placeholder="All Statuses" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Statuses</SelectItem>
                            <SelectItem value="Active">Active</SelectItem>
                            <SelectItem value="Inactive">Inactive</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* Cost Range Filter */}
                <div className="w-full lg:w-40">
                    <Select value={filters.costRange} onValueChange={(value) => handleFilterChange("costRange", value)}>
                        <SelectTrigger>
                            <SelectValue placeholder="All Costs" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Costs</SelectItem>
                            <SelectItem value="0-50">$0 - $50</SelectItem>
                            <SelectItem value="51-100">$51 - $100</SelectItem>
                            <SelectItem value="101-200">$101 - $200</SelectItem>
                            <SelectItem value="201+">$201+</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 w-full lg:w-auto">
                    <Button
                        variant="outline"
                        onClick={clearFilters}
                        disabled={!hasActiveFilters}
                        className="flex items-center gap-2"
                    >
                        <X className="h-4 w-4" />
                        Clear
                    </Button>
                    <Button
                        variant="outline"
                        className="flex items-center gap-2"
                    >
                        <Filter className="h-4 w-4" />
                        More Filters
                    </Button>
                </div>
            </div>

            {/* Active Filters Display */}
            {hasActiveFilters && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex flex-wrap gap-2">
                        <span className="text-sm text-gray-600">Active filters:</span>
                        {filters.search && (
                            <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                                Search: {filters.search}
                                <button
                                    onClick={() => handleFilterChange("search", "")}
                                    className="ml-1 hover:bg-blue-200 rounded-full p-0.5"
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </span>
                        )}
                        {filters.category !== "all" && (
                            <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                                Category: {filters.category}
                                <button
                                    onClick={() => handleFilterChange("category", "all")}
                                    className="ml-1 hover:bg-green-200 rounded-full p-0.5"
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </span>
                        )}
                        {filters.provider !== "all" && (
                            <span className="inline-flex items-center gap-1 px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">
                                Provider: {filters.provider}
                                <button
                                    onClick={() => handleFilterChange("provider", "all")}
                                    className="ml-1 hover:bg-purple-200 rounded-full p-0.5"
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </span>
                        )}
                        {filters.status !== "all" && (
                            <span className="inline-flex items-center gap-1 px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded-full">
                                Status: {filters.status}
                                <button
                                    onClick={() => handleFilterChange("status", "all")}
                                    className="ml-1 hover:bg-orange-200 rounded-full p-0.5"
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </span>
                        )}
                        {filters.costRange !== "all" && (
                            <span className="inline-flex items-center gap-1 px-2 py-1 bg-indigo-100 text-indigo-800 text-xs rounded-full">
                                Cost: {filters.costRange}
                                <button
                                    onClick={() => handleFilterChange("costRange", "all")}
                                    className="ml-1 hover:bg-indigo-200 rounded-full p-0.5"
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </span>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

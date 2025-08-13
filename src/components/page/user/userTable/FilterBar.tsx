"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, X } from "lucide-react";

interface FilterState {
    search: string;
    role: string;
    status: string;
    department: string;
    serviceCategory: string;
}

interface FilterBarProps {
    onFiltersChange?: (filters: FilterState) => void;
}

export default function FilterBar({ onFiltersChange }: FilterBarProps) {
    const [filters, setFilters] = useState<FilterState>({
        search: "",
        role: "all",
        status: "all",
        department: "all",
        serviceCategory: "all"
    });

    const handleFilterChange = (field: string, value: string) => {
        const newFilters = { ...filters, [field]: value };
        setFilters(newFilters);
        onFiltersChange?.(newFilters);
    };

    const clearFilters = () => {
        const clearedFilters = {
            search: "",
            role: "all",
            status: "all",
            department: "all",
            serviceCategory: "all"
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
                            placeholder="Search users by name, email, or job title..."
                            value={filters.search}
                            onChange={(e) => handleFilterChange("search", e.target.value)}
                            className="pl-10"
                        />
                    </div>
                </div>

                {/* Role Filter */}
                <div className="w-full lg:w-40">
                    <Select value={filters.role} onValueChange={(value) => handleFilterChange("role", value)}>
                        <SelectTrigger>
                            <SelectValue placeholder="All Roles" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Roles</SelectItem>
                            <SelectItem value="Admin">Admin</SelectItem>
                            <SelectItem value="User">User</SelectItem>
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

                {/* Department Filter */}
                <div className="w-full lg:w-48">
                    <Select value={filters.department} onValueChange={(value) => handleFilterChange("department", value)}>
                        <SelectTrigger>
                            <SelectValue placeholder="All Departments" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Departments</SelectItem>
                            <SelectItem value="Engineering">Engineering</SelectItem>
                            <SelectItem value="Marketing">Marketing</SelectItem>
                            <SelectItem value="Sales">Sales</SelectItem>
                            <SelectItem value="HR">HR</SelectItem>
                            <SelectItem value="IT">IT</SelectItem>
                            <SelectItem value="Customer Support">Customer Support</SelectItem>
                            <SelectItem value="Finance">Finance</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* Service Category Filter */}
                <div className="w-full lg:w-48">
                    <Select value={filters.serviceCategory} onValueChange={(value) => handleFilterChange("serviceCategory", value)}>
                        <SelectTrigger>
                            <SelectValue placeholder="All Service Categories" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Service Categories</SelectItem>
                            <SelectItem value="Productivity">Productivity</SelectItem>
                            <SelectItem value="Communication">Communication</SelectItem>
                            <SelectItem value="Design">Design</SelectItem>
                            <SelectItem value="Development">Development</SelectItem>
                            <SelectItem value="Project Management">Project Management</SelectItem>
                            <SelectItem value="Marketing">Marketing</SelectItem>
                            <SelectItem value="Finance">Finance</SelectItem>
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
                        {filters.role !== "all" && (
                            <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                                Role: {filters.role}
                                <button
                                    onClick={() => handleFilterChange("role", "all")}
                                    className="ml-1 hover:bg-green-200 rounded-full p-0.5"
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </span>
                        )}
                        {filters.status !== "all" && (
                            <span className="inline-flex items-center gap-1 px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">
                                Status: {filters.status}
                                <button
                                    onClick={() => handleFilterChange("status", "all")}
                                    className="ml-1 hover:bg-purple-200 rounded-full p-0.5"
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </span>
                        )}
                        {filters.department !== "all" && (
                            <span className="inline-flex items-center gap-1 px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded-full">
                                Department: {filters.department}
                                <button
                                    onClick={() => handleFilterChange("department", "all")}
                                    className="ml-1 hover:bg-orange-200 rounded-full p-0.5"
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </span>
                        )}
                        {filters.serviceCategory !== "all" && (
                            <span className="inline-flex items-center gap-1 px-2 py-1 bg-indigo-100 text-indigo-800 text-xs rounded-full">
                                Service Category: {filters.serviceCategory}
                                <button
                                    onClick={() => handleFilterChange("serviceCategory", "all")}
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
"use client";

import { useState, useMemo } from "react";
import ServicesTable from "@/components/page/services/servicesTable/ServicesTable";
import ManagementBar from "@/components/page/services/managementBar/ManagementBar";
import FilterBar from "@/components/page/services/servicesTable/FilterBar";
import servicesData from "@/data/services/services.json";

interface FilterState {
    search: string;
    category: string;
    provider: string;
    status: string;
    costRange: string;
}

export default function Services() {
    const [filters, setFilters] = useState<FilterState>({
        search: "",
        category: "all",
        provider: "all",
        status: "all",
        costRange: "all"
    });

    // Filter the services based on current filters
    const filteredServices = useMemo(() => {
        return servicesData.services.filter(service => {
            // Search filter
            if (filters.search) {
                const searchTerm = filters.search.toLowerCase();
                const searchableText = `${service.name} ${service.description} ${service.provider}`.toLowerCase();
                if (!searchableText.includes(searchTerm)) {
                    return false;
                }
            }

            // Category filter
            if (filters.category !== "all" && service.category !== filters.category) {
                return false;
            }

            // Provider filter
            if (filters.provider !== "all" && service.provider !== filters.provider) {
                return false;
            }

            // Status filter
            if (filters.status !== "all" && service.status !== filters.status) {
                return false;
            }

            // Cost range filter
            if (filters.costRange !== "all") {
                const [min, max] = filters.costRange.split('-').map(val => 
                    val === '+' ? Infinity : parseInt(val)
                );
                if (service.cost < min || (max !== Infinity && service.cost > max)) {
                    return false;
                }
            }

            return true;
        });
    }, [filters]);

    const handleFiltersChange = (newFilters: FilterState) => {
        setFilters(newFilters);
    };

    return (
        <div className="p-6 space-y-6">
            <div className="text-center space-y-4">
                <h1 className="text-3xl font-bold text-gray-900">Service Management</h1>
                <p className="text-gray-600">Manage and monitor all services in the system</p>
            </div>
            <ManagementBar />
            <FilterBar onFiltersChange={handleFiltersChange} />
            <ServicesTable services={filteredServices} />
        </div>
    );
}
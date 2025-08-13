"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import ServicesTable from "@/components/page/services/servicesTable/ServicesTable";
import ManagementBar from "@/components/page/services/managementBar/ManagementBar";
import FilterBar from "@/components/page/services/servicesTable/FilterBar";
import { supabase } from "@/lib/supabase";

interface Service {
    id: string;
    name: string;
    category: string;
    description: string;
    cost: number;
    billing_cycle: string;
    status: string;
    license_type: string;
    created_at: string;
    updated_at: string;
}

interface FilterState {
    search: string;
    category: string;
    status: string;
    costRange: string;
}

export default function Services() {
    const [services, setServices] = useState<Service[]>([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState<FilterState>({
        search: "",
        category: "all",
        status: "all",
        costRange: "all"
    });

    // Fetch services from database
    const fetchServices = useCallback(async () => {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('services')
                .select('*')
                .order('name');

            if (error) throw error;
            setServices(data || []);
        } catch (error) {
            console.error('Error fetching services:', error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchServices();
    }, [fetchServices]);

    // Filter the services based on current filters
    const filteredServices = useMemo(() => {
        return services.filter(service => {
            // Search filter
            if (filters.search) {
                const searchTerm = filters.search.toLowerCase();
                const searchableText = `${service.name} ${service.description} ${service.category}`.toLowerCase();
                if (!searchableText.includes(searchTerm)) {
                    return false;
                }
            }

            // Category filter
            if (filters.category !== "all" && service.category !== filters.category) {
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
    }, [filters, services]);

    const handleFiltersChange = (newFilters: FilterState) => {
        setFilters(newFilters);
    };

    if (loading) {
        return (
            <div className="p-8 space-y-8">
                <div className="text-center space-y-4">
                    <h1 className="text-3xl font-bold text-gray-900">Service Management</h1>
                    <p className="text-gray-600">Loading services...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="p-8 space-y-8">
            <div className="text-center space-y-4">
                <h1 className="text-3xl font-bold text-gray-900">Service Management</h1>
                <p className="text-gray-600">Manage and monitor all services in the system</p>
            </div>
            <ManagementBar onServiceDeleted={fetchServices} />
            <FilterBar onFiltersChange={handleFiltersChange} />
            <ServicesTable 
                services={filteredServices} 
                onServiceUpdated={fetchServices}
            />
        </div>
    );
}
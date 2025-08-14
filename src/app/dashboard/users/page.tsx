"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { supabase } from "@/lib/supabase";
import ManagementBar from "@/components/page/user/managementBar/ManagementBar";
import FilterBar from "@/components/page/user/userTable/FilterBar";
import UserTable from "@/components/page/user/userTable/UserTable";

interface User {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    department: string;
    job_title: string;
    role: string;
    status: string;
    last_login: string;
    timezone: string;
    created_at: string;
    updated_at: string;
    user_services?: Array<{
        id: string;
        status: string;
        assigned_date: string;
        renewal_date: string;
        notes: string;
        services: {
            id: string;
            name: string;
            category: string;
            cost: number;
            billing_cycle: string;
            status: string;
        };
    }>;
}

interface FilterState {
    search: string;
    role: string;
    status: string;
    department: string;
    serviceCategory: string;
}

export default function Users() {
    const [filters, setFilters] = useState<FilterState>({
        search: "",
        role: "all",
        status: "all",
        department: "all",
        serviceCategory: "all"
    });

    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    // Fetch users from Supabase
    const fetchUsers = useCallback(async () => {
        try {
            setLoading(true);
            // Fetch users from Supabase
            const { data, error } = await supabase
                .from('users')
                .select(`
                    *,
                    user_services (
                        id,
                        status,
                        assigned_date,
                        renewal_date,
                        services (
                            id,
                            name,
                            category,
                            cost,
                            billing_cycle
                        )
                    )
                `);
            
            if (error) throw error;
            setUsers(data || []);
        } catch (error) {
            console.error('Error fetching users:', error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    // Filter the users based on current filters
    const filteredUsers = useMemo(() => {
        return users.filter(user => {
            // Search filter
            if (filters.search) {
                const searchTerm = filters.search.toLowerCase();
                const searchableText = `${user.first_name} ${user.last_name} ${user.email} ${user.job_title}`.toLowerCase();
                if (!searchableText.includes(searchTerm)) {
                    return false;
                }
            }

            // Role filter
            if (filters.role !== "all" && user.role !== filters.role) {
                return false;
            }

            // Status filter
            if (filters.status !== "all" && user.status !== filters.status) {
                return false;
            }

            // Department filter
            if (filters.department !== "all" && user.department !== filters.department) {
                return false;
            }

            // Service category filter
            if (filters.serviceCategory !== "all") {
                // TODO: Implement service category filtering when user_services data is available
                return true;
            }

            return true;
        });
    }, [filters, users]);

    const handleFiltersChange = (filters: FilterState) => {
        setFilters(filters);
    };

    if (loading) {
        return (
            <div className="p-8 space-y-8">
                <div className="text-center space-y-4">
                    <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
                    <p className="text-gray-600">Loading users...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="p-8 space-y-8">
            <div className="text-center space-y-4">
                <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
                <p className="text-gray-600">Manage and monitor all users in the system</p>
            </div>
            <ManagementBar onUserCreated={fetchUsers} onUserDeleted={fetchUsers} />
            <FilterBar onFiltersChange={handleFiltersChange} />
            <UserTable 
                users={filteredUsers} 
                onUserUpdated={fetchUsers}
                onUserServicesUpdated={fetchUsers}
            />
        </div>
    );
}
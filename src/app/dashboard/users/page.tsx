"use client";

import { useState, useMemo } from "react";
import UserTable from "@/components/page/user/userTable/UserTable";
import ManagementBar from "@/components/page/user/managementBar/ManagementBar";
import FilterBar from "@/components/page/user/userTable/FilterBar";
import userData from "@/data/users/user.json";

interface FilterState {
    search: string;
    role: string;
    status: string;
    department: string;
    subscriptionType: string;
}

export default function Users() {
    const [filters, setFilters] = useState<FilterState>({
        search: "",
        role: "all",
        status: "all",
        department: "all",
        subscriptionType: "all"
    });

    // Filter the users based on current filters
    const filteredUsers = useMemo(() => {
        return userData.users.filter(user => {
            // Search filter
            if (filters.search) {
                const searchTerm = filters.search.toLowerCase();
                const searchableText = `${user.firstName} ${user.lastName} ${user.email} ${user.jobTitle}`.toLowerCase();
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

            // Subscription type filter
            if (filters.subscriptionType !== "all") {
                const hasMatchingSubscription = user.subscriptions.some(sub => sub.type === filters.subscriptionType);
                if (!hasMatchingSubscription) {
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
                <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
                <p className="text-gray-600">Manage and monitor all users in the system</p>
            </div>
            <ManagementBar />
            <FilterBar onFiltersChange={handleFiltersChange} />
            <UserTable users={filteredUsers} />
        </div>
    );
}
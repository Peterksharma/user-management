"use client";

import { useState, useEffect, useCallback } from "react";
import TileBar from "@/components/page/dashboard/tileBar/tileBar";
import NavBar from "@/components/global/navBar/navBar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CreditCard, PieChart, AlertTriangle, Loader2 } from "lucide-react";
import AlertFeed from "@/components/page/alerts/global/AlertFeed";
import { supabase } from "@/lib/supabase";

interface Service {
    id: string;
    name: string;
    category: string;
    cost: number;
    billing_cycle: string;
}

interface User {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    status: string;
    role: string;
}

interface UserService {
    id: string;
    user_id: string;
    service_id: string;
    status: string;
}

export default function Dashboard() {
    const [services, setServices] = useState<Service[]>([]);
    const [users, setUsers] = useState<User[]>([]);
    const [userServices, setUserServices] = useState<UserService[]>([]);
    const [loading, setLoading] = useState(true);

    // Fetch data from database
    const fetchDashboardData = useCallback(async () => {
        try {
            setLoading(true);
            
            // Fetch services
            const { data: servicesData, error: servicesError } = await supabase
                .from('services')
                .select('*')
                .eq('status', 'Active');

            if (servicesError) throw servicesError;

            // Fetch users
            const { data: usersData, error: usersError } = await supabase
                .from('users')
                .select('*')
                .eq('status', 'Active');

            if (usersError) throw usersError;

            // Fetch user services
            const { data: userServicesData, error: userServicesError } = await supabase
                .from('user_services')
                .select('*')
                .eq('status', 'Active');

            if (userServicesError) throw userServicesError;

            setServices(servicesData || []);
            setUsers(usersData || []);
            setUserServices(userServicesData || []);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchDashboardData();
    }, [fetchDashboardData]);

    // Calculate cost breakdown by service
    const serviceCosts = services.map(service => ({
        name: service.name,
        cost: service.cost,
        users: userServices.filter(us => us.service_id === service.id).length
    })).sort((a, b) => b.cost - a.cost);

    // Calculate service distribution
    const serviceDistribution = services.reduce((acc, service) => {
        const category = service.category;
        acc[category] = (acc[category] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    if (loading) {
        return (
            <div className="p-6 space-y-6">
                <div className="text-center space-y-4">
                    <h1 className="text-3xl font-bold text-gray-900">Welcome to the User Management System Dashboard</h1>
                    <p className="text-gray-600">Loading dashboard data...</p>
                </div>
                <div className="flex items-center justify-center p-8">
                    <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
                </div>
            </div>
        );
    }

    return (
        <div className="p-6 space-y-6">
            <div className="text-center space-y-4">
                <h1 className="text-3xl font-bold text-gray-900">Welcome to the User Management System Dashboard</h1>
                <p className="text-gray-600">Manage your users, services, and system overview</p>
            </div>
            <NavBar />
            <TileBar users={users} services={services} userServices={userServices} />
            
            {/* Two larger cards for detailed breakdowns */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Cost Breakdown by Service */}
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <CreditCard className="h-5 w-5 text-blue-600" />
                            Cost Breakdown by Service
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="h-80 overflow-y-auto">
                        <div className="space-y-4">
                            {serviceCosts.slice(0, 8).map((serviceCost, index) => {
                                const service = services.find(s => s.name === serviceCost.name);
                                return (
                                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                        <div className="flex-1">
                                            <p className="font-medium text-gray-900">{serviceCost.name}</p>
                                            <p className="text-sm text-gray-600">{serviceCost.users} users assigned</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-blue-600">${serviceCost.cost}</p>
                                            <p className="text-xs text-gray-500">per {service?.billing_cycle?.toLowerCase() || 'month'}</p>
                                        </div>
                                    </div>
                                );
                            })}
                            {serviceCosts.length > 8 && (
                                <p className="text-sm text-gray-500 text-center">
                                    +{serviceCosts.length - 8} more services
                                </p>
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Service Distribution */}
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <PieChart className="h-5 w-5 text-green-600" />
                            Service Distribution by Category
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="h-80 overflow-y-auto">
                        <div className="space-y-4">
                            {Object.entries(serviceDistribution).map(([category, count]) => (
                                <div key={category} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                        <span className="font-medium text-gray-900">{category}</span>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-green-600">{count}</p>
                                        <p className="text-xs text-gray-500">services</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Active Alerts Card */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5 text-orange-600" />
                        Active Alerts
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <AlertFeed 
                        variant="full" 
                        maxHeight="max-h-96"
                        showHeader={false}
                        showFooter={false}
                    />
                </CardContent>
            </Card>
        </div>
    );
}

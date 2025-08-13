import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Shield, CreditCard, Activity, TrendingUp } from "lucide-react";

interface User {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    status: string;
    role: string;
}

interface Service {
    id: string;
    name: string;
    category: string;
    cost: number;
    billing_cycle: string;
}

interface UserService {
    id: string;
    user_id: string;
    service_id: string;
    status: string;
}

interface TileBarProps {
    users: User[];
    services: Service[];
    userServices: UserService[];
}

export default function TileBar({ users, services, userServices }: TileBarProps) {
    // Calculate statistics from data
    const totalUsers = users.length;
    const activeUsers = users.filter(user => user.status === 'Active').length;
    const inactiveUsers = users.filter(user => user.status === 'Inactive').length;
    
    const totalServices = services.length;
    
    // Calculate total subscription costs from user_services
    const totalSubscriptionCost = userServices.reduce((total, userService) => {
        const service = services.find(s => s.id === userService.service_id);
        return total + (service?.cost || 0);
    }, 0);
    
    // Calculate average cost per user
    const averageCostPerUser = totalUsers > 0 ? Math.round(totalSubscriptionCost / totalUsers) : 0;
    
    // Count different roles
    const roleCounts = users.reduce((acc, user) => {
        acc[user.role] = (acc[user.role] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {/* Total Users Card */}
            <Card className="hover:shadow-md transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-600">Total Users</CardTitle>
                    <Users className="h-4 w-4 text-blue-600" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-gray-900">{totalUsers}</div>
                    <p className="text-xs text-gray-500">
                        {activeUsers} active, {inactiveUsers} inactive
                    </p>
                </CardContent>
            </Card>

            {/* Active Users Card */}
            <Card className="hover:shadow-md transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-600">Active Users</CardTitle>
                    <Activity className="h-4 w-4 text-green-600" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-green-600">{activeUsers}</div>
                    <p className="text-xs text-gray-500">
                        {Math.round((activeUsers / totalUsers) * 100)}% of total users
                    </p>
                </CardContent>
            </Card>

            {/* Total Services Card */}
            <Card className="hover:shadow-md transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-600">Available Services</CardTitle>
                    <Shield className="h-4 w-4 text-purple-600" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-purple-600">{totalServices}</div>
                    <p className="text-xs text-gray-500">
                        Software, tools & platforms
                    </p>
                </CardContent>
            </Card>

            {/* Total Subscription Cost Card */}
            <Card className="hover:shadow-md transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-600">Monthly Cost</CardTitle>
                    <CreditCard className="h-4 w-4 text-orange-600" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-orange-600">${totalSubscriptionCost.toLocaleString()}</div>
                    <p className="text-xs text-gray-500">
                        ${averageCostPerUser} avg per user
                    </p>
                </CardContent>
            </Card>

            {/* Role Distribution Card */}
            <Card className="hover:shadow-md transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-600">Role Distribution</CardTitle>
                    <TrendingUp className="h-4 w-4 text-indigo-600" />
                </CardHeader>
                <CardContent>
                    <div className="space-y-2">
                        {Object.entries(roleCounts).map(([role, count]) => (
                            <div key={role} className="flex justify-between items-center">
                                <span className="text-xs text-gray-500 capitalize">{role}</span>
                                <span className="text-sm font-medium text-gray-900">{count}</span>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
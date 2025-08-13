import TileBar from "@/components/page/tileBar/tileBar";
import NavBar from "@/components/global/navBar/navBar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CreditCard, PieChart, AlertTriangle } from "lucide-react";
import userData from "@/data/users/user.json";
import servicesData from "@/data/services/services.json";

export default function Dashboard() {
    // Calculate cost breakdown by service
    const serviceCosts = servicesData.services.map(service => ({
        name: service.name,
        cost: service.cost,
        users: userData.users.filter(user => 
            user.assignedServices.includes(service.id)
        ).length
    })).sort((a, b) => b.cost - a.cost);

    // Calculate service distribution
    const serviceDistribution = servicesData.services.reduce((acc, service) => {
        const category = service.category;
        acc[category] = (acc[category] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    return (
        <div className="p-6 space-y-6">
            <div className="text-center space-y-4">
                <h1 className="text-3xl font-bold text-gray-900">Welcome to the User Management System Dashboard</h1>
                <p className="text-gray-600">Manage your users, services, and system overview</p>
            </div>
            <NavBar />
            <TileBar />
            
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
                            {serviceCosts.slice(0, 8).map((service, index) => (
                                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <div className="flex-1">
                                        <p className="font-medium text-gray-900">{service.name}</p>
                                        <p className="text-sm text-gray-600">{service.users} users assigned</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-blue-600">${service.cost}</p>
                                        <p className="text-xs text-gray-500">per month</p>
                                    </div>
                                </div>
                            ))}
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
                <CardContent>
                    <div className="text-center py-8">
                        <AlertTriangle className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500">No active alerts at the moment</p>
                        <p className="text-sm text-gray-400 mt-2">System is running smoothly</p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { IoSettings } from "react-icons/io5";
import { DiDrupal } from "react-icons/di";
import HeaderAlerts from "../../page/alerts/global/HeaderAlerts";



export default function Header() { 
    return (
        <header className="flex justify-between items-center p-4">
            <Link href="/" className="flex items-center space-x-3">
                <DiDrupal className="text-5xl font-bold flex-shrink-0" />
                <div className="flex flex-col">
                    <h1 className="text-2xl font-bold leading-tight">User Management</h1>
                    <h2 className="text-sm font-bold text-gray-600">Xcelpros Intuitive Management</h2>
                </div>
            </Link>
            <div className="flex items-center gap-2">
                <HeaderAlerts />
                <Link href='/dashboard/settings'>
                <IoSettings />
                </Link>
                <Input type="text" placeholder="Search" />
                <Button>Login</Button>
            </div>
        </header>
    );
}
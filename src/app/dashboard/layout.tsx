"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/global/header/Header";
import NavBar from "@/components/global/navBar/navBar";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const isDashboardHome = pathname === "/dashboard";

    return (
        <div>
            <Header />
            {!isDashboardHome && <NavBar />}
            
            <main>
                {children}
            </main>
        </div>
    );
}

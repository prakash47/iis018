"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { User, History, Calendar, Heart, Bell, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
    { name: "Account Info", icon: <User className="w-5 h-5" />, href: "/profile" },
    { name: "Order History", icon: <History className="w-5 h-5" />, href: "/profile/orders" },
    { name: "My Reservations", icon: <Calendar className="w-5 h-5" />, href: "/profile/reservations" },
    { name: "Saved Items", icon: <Heart className="w-5 h-5" />, href: "/profile/saved" },
];

const ProfileSidebar = () => {
    const pathname = usePathname();

    return (
        <aside className="w-full lg:w-72 flex flex-col gap-6">
            <div className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-accent/20">
                <nav className="space-y-3">
                    {menuItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    "w-full flex items-center gap-4 px-6 py-4 rounded-xl text-[12px] font-bold tracking-wide transition-all uppercase whitespace-nowrap",
                                    isActive
                                        ? "bg-primary/10 text-primary border border-primary/5"
                                        : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                                )}
                            >
                                <span className={cn("transition-colors", isActive ? "text-primary" : "text-muted-foreground/60")}>
                                    {item.icon}
                                </span>
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="h-px bg-accent/20 my-6 mx-2" />

                <Link
                    href="/profile/logout"
                    className={cn(
                        "w-full flex items-center gap-4 px-6 py-4 rounded-xl text-[12px] font-bold tracking-wide transition-all uppercase whitespace-nowrap",
                        pathname === "/profile/logout"
                            ? "bg-red-50 text-red-600 border border-red-50"
                            : "text-red-500 hover:bg-red-50"
                    )}
                >
                    <LogOut className="w-5 h-5" />
                    Sign Out
                </Link>
            </div>
        </aside>
    );
};

export default ProfileSidebar;

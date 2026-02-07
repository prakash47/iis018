"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import ProfileSidebar from "@/components/profile/ProfileSidebar";
import { usePathname } from "next/navigation";

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    // Simple breadcrumb logic
    const getBreadcrumb = () => {
        const parts = pathname.split('/').filter(p => p);
        return parts.map((part, index) => {
            const href = `/${parts.slice(0, index + 1).join('/')}`;
            const label = part.charAt(0).toUpperCase() + part.slice(1).replace('-', ' ');
            return (
                <React.Fragment key={href}>
                    <Link href={href} className="hover:text-primary transition-colors font-bold">
                        {label}
                    </Link>
                    {index < parts.length - 1 && <ChevronRight className="w-2.5 h-2.5 text-muted-foreground/30" />}
                </React.Fragment>
            );
        });
    };

    return (
        <div className="bg-[#FAF9F6] min-h-screen pt-28 pb-20 px-6 md:px-12">
            <div className="max-w-7xl mx-auto">
                {/* Breadcrumbs */}
                <nav className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest text-muted-foreground/60 mb-8 ml-1">
                    <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                    <ChevronRight className="w-2.5 h-2.5 text-muted-foreground/30" />
                    {getBreadcrumb()}
                </nav>

                <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
                    {/* Sidebar */}
                    <ProfileSidebar />

                    {/* Main Content */}
                    <div className="flex-grow">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}

"use client";

import Link from "next/link";
import { User } from "lucide-react";

const ProfileHeader = () => {
    return (
        <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-accent/20 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
                <div className="relative w-24 h-24 rounded-full overflow-hidden bg-accent/30 flex items-center justify-center border-4 border-white shadow-xl">
                    <User className="w-12 h-12 text-muted-foreground" />
                </div>
                <div className="text-center md:text-left">
                    <h2 className="text-2xl font-black">Julian Thorne</h2>
                    <p className="text-sm text-muted-foreground">Aura Member since October 2023</p>
                </div>
            </div>

            <Link href="/profile/edit">
                <button className="px-8 py-3 bg-[#1e1e1e] text-white font-black text-xs tracking-widest uppercase rounded-2xl hover:opacity-90 transition-opacity">
                    Edit Profile
                </button>
            </Link>
        </div>
    );
};

export default ProfileHeader;

"use client"
import Link from 'next/link';
import { cn } from "@/lib/utils";
import { User } from '@/types/user';
import { Spinner } from './ui/spinner';
import React, { useState } from 'react'
import { toast } from '@/hooks/use-toast';
import { useRouter } from "next/navigation";
import Branding from "@/components/Branding";
import { api, routes } from '@/lib/api/common';
import { Button } from "@/components/ui/button";
import { handleApiError } from '@/lib/api/api-utils';
import { FiMenu, FiX, FiLogOut } from "react-icons/fi";
import { useQueryClient } from '@tanstack/react-query';

type HomeAuthNavProps = {
    user: User | null;
};

const logoutButtonClass =
    "gap-2 rounded-lg border border-red-500/40 bg-red-500/10 text-red-300 " +
    "transition-colors hover:border-red-400/60 hover:bg-red-500/20 hover:text-red-200 " +
    "focus-visible:ring-red-400/50 disabled:opacity-60";

export default function HomeAuthNav({ user }: HomeAuthNavProps) {

    const router = useRouter();    
    const queryClient = useQueryClient()
    const [open, setOpen] = useState(false);
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const links = [
        { name: "Create Account", href: "/signup", isHidden: user ? true : false },
        { name: "Login", href: "/login", isHidden: user ? true : false },
    ]

    const handleLogout = async () => {
        setIsLoggingOut(true);
        try {
            await api.post({ url: routes.logout })
            setOpen(false);
            router.refresh();
            queryClient.clear()
        } catch (error) {
            const { title, message } = handleApiError(error)
            toast({ title, variant: "destructive", description: message })
        } finally {
            setIsLoggingOut(false);
        }
    }

    return (
        <header className="sticky top-0 z-30 border-b border-white/10 bg-black/40 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">

                <Branding />

                <nav className="hidden items-center gap-8 text-sm font-medium text-gray-300 md:flex">
                    {links.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={cn(link.isHidden ? "hidden" : "", "transition hover:text-white")}
                        >
                            {link.name}
                        </Link>
                    ))}
                    {user && (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={handleLogout}
                            disabled={isLoggingOut}
                            className={logoutButtonClass}
                        >
                            <FiLogOut size={16} />
                            {isLoggingOut ? "Logging out..." : "Logout"}
                        </Button>
                    )}
                </nav>

                <Button
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle menu"
                    variant="ghost"
                    size="icon"
                    className="md:hidden text-white hover:bg-white/10">
                    {open ? <FiX size={22} /> : <FiMenu size={22} />}
                </Button>
            </div>

            {open && (
                <div className="border-t border-white/10 bg-gradient-to-br from-indigo-600/40 via-purple-500/30 to-cyan-400/20 md:hidden">
                    <nav className="flex flex-col gap-1 px-6 py-4 text-sm font-medium text-gray-300">
                        <Link
                            href="/app/playground"
                            onClick={() => setOpen(false)}
                            className="rounded-md px-3 py-3 transition hover:bg-white/10 hover:text-white"
                        >
                            Playground
                        </Link>

                        {user ? (
                            <Button
                                variant="ghost"
                                onClick={handleLogout}
                                disabled={isLoggingOut}
                                className={cn(logoutButtonClass, "mt-3 w-full justify-center")}
                            >
                                <FiLogOut size={16} />
                                {isLoggingOut ? <Spinner /> : "Logout"}
                            </Button>
                        ) : (
                            <Link
                                href="/signup"
                                onClick={() => setOpen(false)}
                                className="rounded-md px-3 py-3 transition hover:bg-white/10 hover:text-white"
                            >
                                Sign Up
                            </Link>
                        )}
                    </nav>
                </div>
            )}
        </header>
    )
}
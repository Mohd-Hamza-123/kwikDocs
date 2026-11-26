
import React from "react";
import { FiLayers } from "react-icons/fi";

export default function Layout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen space-y-10 bg-[#090d16] p-4 text-slate-100 sm:p-6 lg:p-8">
            <div className="mx-auto max-w-7xl">
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <div className="mb-2 flex items-center gap-2 text-sm text-indigo-400">
                            <FiLayers size={17} />
                            <span>Technology Management</span>
                        </div>

                        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                            Technologies
                        </h1>

                        <p className="mt-2 text-sm text-slate-400">
                            Manage your technology stack and organize technologies by category.
                        </p>
                    </div>
                </div>
            </div>

            {children}
        </div>
    );
}

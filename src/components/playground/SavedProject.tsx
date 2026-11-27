"use client"
import React, { useState } from 'react'
import {
    Code2,
    Plus,
    Search,
    MoreVertical,
    Clock3,
    Trash2,
    ExternalLink,
    FileCode2,
} from "lucide-react";
import { useRouter } from "next/navigation";

type Playground = {
  id: string;
  name: string;
  language: string;
  description?: string;
  updatedAt: string;
};

const savedPlaygrounds: Playground[] = [
    {
        id: "1",
        name: "JavaScript Basics",
        language: "JavaScript",
        description: "Practicing arrays, objects and functions",
        updatedAt: "2 hours ago",
    },
    {
        id: "2",
        name: "React Counter",
        language: "React",
        description: "Simple counter component",
        updatedAt: "Yesterday",
    },
    {
        id: "3",
        name: "API Testing",
        language: "TypeScript",
        description: "Testing REST API requests",
        updatedAt: "3 days ago",
    },
    {
        id: "4",
        name: "Node.js Playground",
        language: "Node.js",
        description: "Experimenting with Node.js",
        updatedAt: "1 week ago",
    },
];

const languageStyles: Record<string, string> = {
    JavaScript: "bg-yellow-500/10 text-yellow-400",
    TypeScript: "bg-blue-500/10 text-blue-400",
    React: "bg-cyan-500/10 text-cyan-400",
    "Node.js": "bg-green-500/10 text-green-400",
};

export default function SavedProject() {

    const router = useRouter();
    const [search, setSearch] = useState("");

    const filteredPlaygrounds = savedPlaygrounds.filter((playground) =>
        playground.name.toLowerCase().includes(search.toLowerCase()));

    const handleOpenPlayground = (id: string) => {
        router.push(`/playground/${id}`);
    };

    return (
        <>
            {/* Saved Playgrounds */}
            <section>
                <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-lg font-semibold">Your Playgrounds</h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Continue where you left off.
                        </p>
                    </div>

                    {/* Search */}
                    <div className="relative w-full sm:w-64">
                        <Search
                            size={17}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                        />

                        <input
                            type="text"
                            placeholder="Search playgrounds..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="h-10 w-full rounded-lg border border-gray-800 bg-[#11161d] pl-10 pr-4 text-sm text-white outline-none placeholder:text-gray-600 focus:border-indigo-500/60"
                        />
                    </div>
                </div>

                {/* Playground List */}
                <div className="overflow-hidden rounded-2xl border border-gray-800 bg-[#11161d]">
                    {filteredPlaygrounds.length > 0 ? (
                        <div className="divide-y divide-gray-800">
                            {filteredPlaygrounds.map((playground) => (
                                <div
                                    key={playground.id}
                                    className="group flex items-center gap-4 p-4 transition hover:bg-[#171d25] sm:p-5"
                                >
                                    <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-800 text-gray-400 sm:flex">
                                        <FileCode2 size={19} />
                                    </div>

                                    <button
                                        onClick={() => handleOpenPlayground(playground.id)}
                                        className="min-w-0 flex-1 text-left"
                                    >
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h3 className="truncate font-medium text-gray-100 transition group-hover:text-indigo-400">
                                                {playground.name}
                                            </h3>

                                            <span
                                                className={`rounded-md px-2 py-0.5 text-xs font-medium ${languageStyles[playground.language] ??
                                                    "bg-gray-800 text-gray-400"
                                                    }`}
                                            >
                                                {playground.language}
                                            </span>
                                        </div>

                                        {playground.description && (
                                            <p className="mt-1 truncate text-sm text-gray-500">
                                                {playground.description}
                                            </p>
                                        )}

                                        <div className="mt-2 flex items-center gap-1.5 text-xs text-gray-600">
                                            <Clock3 size={13} />
                                            <span>Edited {playground.updatedAt}</span>
                                        </div>
                                    </button>

                                    <div className="flex items-center">
                                        <button
                                            className="rounded-lg p-2 text-gray-500 transition hover:bg-red-500/10 hover:text-red-400"
                                            title="Delete playground"
                                            onClick={() => {
                                                console.log("Delete:", playground.id);
                                            }}
                                        >
                                            <Trash2 size={17} />
                                        </button>

                                        <button
                                            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-800 hover:text-gray-200"
                                            title="More options"
                                        >
                                            <MoreVertical size={18} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gray-800 text-gray-500">
                                <Search size={21} />
                            </div>

                            <h3 className="font-medium text-gray-300">
                                No playgrounds found
                            </h3>

                            <p className="mt-1 text-sm text-gray-600">
                                Try searching with a different name.
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </>
    )
}

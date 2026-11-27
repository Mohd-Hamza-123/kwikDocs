import { Code2 } from 'lucide-react'
import React from 'react'

export default function layout({ children }: { children: React.ReactNode }) {
    return <main className="min-h-screen bg-[#0d1117] text-white">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-14">

            <div className="mb-10">
                <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                        <Code2 size={23} />
                    </div>

                    <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                        Playground
                    </h1>
                </div>

                <p className="text-sm leading-6 text-gray-400 sm:text-base">
                    Write, run and experiment with code directly in your browser.
                    Create a new playground or continue working on one of your saved
                    projects.
                </p>
            </div>
            {children}
        </div>
    </main>

}

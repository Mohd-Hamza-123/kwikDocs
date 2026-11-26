
"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import { UseFormReturn } from "react-hook-form";

import {
    FiCode,
    FiEdit2,
    FiTrash2,
    FiLayers,
} from "react-icons/fi";

import { toast } from "@/hooks/use-toast";

interface TechnologyListProps {
    form: UseFormReturn<any>;

    isTechUpdate: boolean;
    setIsTechUpdate: React.Dispatch<React.SetStateAction<boolean>>;

    setImageURL: React.Dispatch<React.SetStateAction<string>>;

    formRef: React.RefObject<HTMLDivElement | null>;
    technologyInputRef: React.RefObject<HTMLInputElement | null>;

    image_Delete_ID: React.MutableRefObject<string>;
    categoryID: React.MutableRefObject<string>;
}

export default function TechnologyList({
    form,
    setIsTechUpdate,
    setImageURL,
    formRef,
    technologyInputRef,
    image_Delete_ID,
    categoryID,
}: TechnologyListProps) {

    const { setValue, reset } = form;

    // Fetch Technologies
    const {
        data,
        error: technologyError,
        isPending: technologyPending,
        refetch,
    } = useQuery({
        queryKey: ["technologies"],

        queryFn: async () => {
            const response = await fetch("/api/tech");

            if (!response.ok) {
                throw new Error("Failed to fetch technologies.");
            }

            return await response.json();
        },

        staleTime: Infinity,
    });

    const technology = data?.payload || [];

    // Delete Technology
    const handleDeleteCategory = async (
        id: string,
        categoryName: string
    ) => {

        const flag = prompt(
            `Are you sure you want to delete the '${categoryName}' category? Please note that all products related to this category will also be deleted. Type 'YES' to confirm this action.`
        );

        if (flag !== "YES") {
            toast({
                title: "Product not deleted",
            });

            return;
        }

        // Connect your delete API mutation here.
        // No delete endpoint was provided in the original code.

        toast({
            variant: "destructive",
            title: "Delete API is not configured.",
            description: `Technology: ${categoryName}`,
        });
    };

    // Edit Technology
    const handleEditCategory = (tech: any, techType: string) => {

        // Scroll to form
        formRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });

        // Update form fields
        setValue("name", tech?.name || "");
        setValue("description", tech?.description || "");
        setValue("techType", techType);

        // Store technology ID
        categoryID.current = tech?._id || "";

        // Existing image
        setImageURL(tech?.image?.secure_url || "");

        image_Delete_ID.current = tech?.image?.public_id || "";

        // Clear previous image selection
        setValue("image", "");
        setValue("deleteImage", "");

        // Switch to update mode
        setIsTechUpdate(true);

        // Focus technology input after scrolling
        setTimeout(() => {
            technologyInputRef.current?.focus({
                preventScroll: true,
            });
        }, 400);
    };

    // Loading State
    if (technologyPending) {
        return (
            <div className="rounded-2xl border border-slate-700/70 bg-[#111827] px-5 py-16 text-center">
                <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-slate-600 border-t-indigo-500" />

                <p className="text-sm text-slate-400">
                    Loading technologies...
                </p>
            </div>
        );
    }

    // Error State
    if (technologyError) {
        return (
            <div className="rounded-2xl border border-red-500/20 bg-red-500/5 px-5 py-10 text-center">
                <p className="font-medium text-red-400">
                    Failed to load technologies.
                </p>

                <p className="mt-2 text-sm text-slate-400">
                    {technologyError.message}
                </p>

                <button
                    type="button"
                    onClick={() => refetch()}
                    className="mt-4 rounded-lg bg-indigo-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-indigo-500"
                >
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-8">

            {/* Section Header */}
            <div>
                <h2 className="text-xl font-bold text-white">
                    Technology Categories
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                    View and manage your existing technologies.
                </p>
            </div>

            {/* Empty State */}
            {technology.length === 0 && (
                <div className="rounded-2xl border border-dashed border-slate-700 bg-[#111827] px-5 py-16 text-center">

                    <FiLayers
                        className="mx-auto mb-4 text-slate-500"
                        size={36}
                    />

                    <h3 className="font-semibold text-slate-200">
                        No technologies found
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                        Create your first technology using the form above.
                    </p>
                </div>
            )}

            {/* Technology Categories */}
            {technology.map((techObj: any) => (

                <div
                    key={techObj?.techType}
                    className="overflow-hidden rounded-2xl border border-slate-700/70 bg-[#111827] shadow-lg shadow-black/10"
                >

                    {/* Category Header */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/70 bg-[#172033] px-5 py-5 sm:px-6">

                        <div className="flex items-center gap-3">

                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                                <FiCode size={21} />
                            </div>

                            <div>
                                <h3 className="text-base font-semibold capitalize text-white">
                                    {techObj?.techType}
                                </h3>

                                <p className="mt-1 text-xs text-slate-400">
                                    Technology Category
                                </p>
                            </div>

                        </div>

                        <span className="rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1.5 text-xs font-medium text-indigo-300">
                            {techObj?.technologies?.length || 0} Technologies
                        </span>

                    </div>

                    {/* Technology Table */}
                    <div className="overflow-x-auto">

                        <table className="w-full min-w-[550px] text-left text-sm">

                            <thead className="bg-[#0d1422] text-xs uppercase tracking-wider text-slate-400">

                                <tr>
                                    <th className="px-6 py-4 font-semibold">
                                        Sr. No.
                                    </th>

                                    <th className="px-6 py-4 font-semibold">
                                        Technology
                                    </th>

                                    <th className="px-6 py-4 text-center font-semibold">
                                        Edit
                                    </th>

                                    <th className="px-6 py-4 text-center font-semibold">
                                        Delete
                                    </th>
                                </tr>

                            </thead>

                            <tbody className="divide-y divide-slate-700/60">

                                {techObj?.technologies?.map(
                                    (tech: any, index: number) => (

                                        <tr
                                            key={tech?._id}
                                            className="group transition-colors hover:bg-slate-800/60"
                                        >

                                            {/* Serial Number */}
                                            <td className="whitespace-nowrap px-6 py-5 font-medium text-slate-400">
                                                {String(index + 1).padStart(2, "0")}
                                            </td>

                                            {/* Technology Name */}
                                            <td className="px-6 py-5">

                                                <div className="flex items-center gap-3">

                                                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400">
                                                        <FiCode size={17} />
                                                    </div>

                                                    <span className="font-medium text-slate-200">
                                                        {tech?.name}
                                                    </span>

                                                </div>

                                            </td>

                                            {/* Edit Button */}
                                            <td className="px-6 py-5 text-center">

                                                <button
                                                    type="button"
                                                    title="Edit technology"
                                                    onClick={() =>
                                                        handleEditCategory(
                                                            tech,
                                                            techObj?.techType
                                                        )
                                                    }
                                                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-indigo-500/15 hover:text-indigo-400"
                                                >
                                                    <FiEdit2 size={18} />
                                                </button>

                                            </td>

                                            {/* Delete Button */}
                                            <td className="px-6 py-5 text-center">

                                                <button
                                                    type="button"
                                                    title="Delete technology"
                                                    onClick={() =>
                                                        handleDeleteCategory(
                                                            tech?._id,
                                                            tech?.name
                                                        )
                                                    }
                                                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-red-500/15 hover:text-red-400"
                                                >
                                                    <FiTrash2 size={18} />
                                                </button>

                                            </td>

                                        </tr>
                                    )
                                )}

                                {/* Empty Category */}
                                {(!techObj?.technologies ||
                                    techObj.technologies.length === 0) && (

                                        <tr>
                                            <td
                                                colSpan={4}
                                                className="px-6 py-8 text-center text-sm text-slate-500"
                                            >
                                                No technologies in this category.
                                            </td>
                                        </tr>
                                    )}

                            </tbody>

                        </table>

                    </div>

                </div>
            ))}

        </div>
    );
}

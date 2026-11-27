"use client"
import React from 'react'
import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import useCurrentUser from '@/hooks/use-current-user';
import { FiPlus, FiExternalLink } from "react-icons/fi";
import { useMutation } from '@tanstack/react-query';
import { api } from '@/lib/api/common';
import { toast } from '@/hooks/use-toast';

export default function CreateProject() {


    const userData = useCurrentUser()

    const [openCreateDialog, setOpenCreateDialog] = useState(false);

    const {
        register,
        handleSubmit,
        control,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({
        defaultValues: {
            title: "",
            language: "",
            description: "",
        },
    });

    const mutation = useMutation({
        mutationFn: api.post,
        onSuccess: (data) => {
            console.log(data)
        },
        onError: (error: unknown) => {
            const message = error instanceof Error ? error.message : "something went wrong"
            console.error(message)
            toast({
                variant: "destructive",
                title: "Login failed",
            })
            setOpenCreateDialog(false);
            reset();
        },

    });

    const handleCreatePlayground = async (data: { title: string; language: string; description: string }) => {
        mutation.mutate({ data, url: '/api/playground/create' });
        // const project = await createProject({
        //     title: data.title.trim(),
        //     techStack: data.language,
        //     description: data.description || "",
        //     views: 0,
        //     user: userData._id,
        // });
        // console.log(project);
    };
    return (

        <>

            <section>
                <button
                    onClick={() => setOpenCreateDialog(true)}
                    className="group flex w-full items-center justify-between rounded-2xl border border-gray-800 bg-[#151b23] p-5 text-left transition hover:border-indigo-500/50 hover:bg-[#181f29] sm:p-6"
                >
                    <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-500 text-white shadow-lg shadow-indigo-500/20 transition group-hover:scale-105">
                            <FiPlus size={24} />
                        </div>

                        <div>
                            <h2 className="font-medium text-white">
                                Create a new Playground
                            </h2>

                            <p className="mt-1 text-sm text-gray-400">
                                Start with a fresh code editor
                            </p>
                        </div>
                    </div>

                    <FiExternalLink
                        size={18}
                        className="text-gray-500 transition group-hover:text-indigo-400"
                    />
                </button>
            </section>

            <Dialog
                open={openCreateDialog}
                onOpenChange={setOpenCreateDialog}
            >
                <DialogContent className="border-gray-800 bg-[#11161d] text-white sm:max-w-[480px]">

                    <form onSubmit={handleSubmit(handleCreatePlayground)}>

                        <DialogHeader>
                            <DialogTitle className="text-xl">
                                Create a new Playground
                            </DialogTitle>

                            <DialogDescription className="text-gray-400">
                                Choose a language and give your playground a name to get started.
                            </DialogDescription>
                        </DialogHeader>

                        <div className="space-y-5 py-3">

                            {/* Title */}
                            <div className="space-y-2">
                                <label
                                    htmlFor="playground-title"
                                    className="text-sm font-medium text-gray-200"
                                >
                                    Title
                                </label>

                                <input
                                    id="playground-title"
                                    type="text"
                                    placeholder="e.g. JavaScript Practice"
                                    {...register("title", {
                                        required: "Title is required",
                                        validate: (value) =>
                                            value.trim().length > 0 || "Title cannot be empty",
                                    })}
                                    className="h-10 w-full rounded-lg border border-gray-800 bg-[#0d1117] px-3 text-sm text-white outline-none placeholder:text-gray-600 transition focus:border-indigo-500"
                                />

                                {errors.title && (
                                    <p className="text-xs text-red-400">
                                        {errors.title.message}
                                    </p>
                                )}
                            </div>

                            {/* Language */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-200">
                                    Language
                                </label>

                                <Controller
                                    name="language"
                                    control={control}
                                    rules={{
                                        required: "Please select a language",
                                    }}
                                    render={({ field }) => (
                                        <Select
                                            value={field.value}
                                            onValueChange={field.onChange}
                                        >
                                            <SelectTrigger className="h-10 w-full border-gray-800 bg-[#0d1117] text-gray-200">
                                                <SelectValue placeholder="Select a language" />
                                            </SelectTrigger>

                                            <SelectContent className="border-gray-800 bg-[#151b23] text-gray-200">

                                                <SelectItem value="html-css">
                                                    HTML and CSS
                                                </SelectItem>

                                                <SelectItem value="html-css-javascript">
                                                    HTML, CSS, JavaScript
                                                </SelectItem>

                                                <SelectItem value="javascript">
                                                    JavaScript
                                                </SelectItem>

                                                <SelectItem value="typescript">
                                                    TypeScript
                                                </SelectItem>

                                                <SelectItem value="python">
                                                    Python
                                                </SelectItem>

                                                <SelectItem value="markdown">
                                                    Markdown
                                                </SelectItem>

                                            </SelectContent>
                                        </Select>
                                    )}
                                />

                                {errors.language && (
                                    <p className="text-xs text-red-400">
                                        {errors.language.message}
                                    </p>
                                )}
                            </div>

                            {/* Description */}
                            <div className="space-y-2">
                                <label
                                    htmlFor="playground-description"
                                    className="text-sm font-medium text-gray-200"
                                >
                                    Description{" "}
                                    <span className="font-normal text-gray-600">
                                        (optional)
                                    </span>
                                </label>

                                <textarea
                                    id="playground-description"
                                    placeholder="What are you working on?"
                                    {...register("description")}
                                    rows={3}
                                    className="w-full resize-none rounded-lg border border-gray-800 bg-[#0d1117] px-3 py-2.5 text-sm text-white outline-none placeholder:text-gray-600 transition focus:border-indigo-500"
                                />
                            </div>

                        </div>

                        <DialogFooter className="gap-2">

                            <button
                                type="button"
                                onClick={() => {
                                    setOpenCreateDialog(false);
                                    reset();
                                }}
                                className="rounded-lg border border-gray-800 px-4 py-2 text-sm font-medium text-gray-300 transition hover:bg-gray-800"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-600 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                {isSubmitting ? "Creating..." : "Create Playground"}
                            </button>

                        </DialogFooter>

                    </form>

                </DialogContent>
            </Dialog>
        </>
    )
}

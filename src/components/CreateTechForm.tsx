
"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { UseFormReturn } from "react-hook-form";

import {
  FiPlus,
  FiUploadCloud,
  FiX,
} from "react-icons/fi";

import { toast } from "@/hooks/use-toast";
import { technologyEnums } from "@/constant";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

import { api, routes } from "@/lib/api/common";
import { useAppSelector } from "@/lib/hooks/hooks";

interface CreateTechFormProps {
  form: UseFormReturn<any>;

  isTechUpdate: boolean;
  setIsTechUpdate: React.Dispatch<React.SetStateAction<boolean>>;

  imageURL: string;
  setImageURL: React.Dispatch<React.SetStateAction<string>>;

  formRef: React.RefObject<HTMLDivElement | null>;
  technologyInputRef: React.RefObject<HTMLInputElement | null>;

  image_Delete_ID: React.MutableRefObject<string>;
  categoryID: React.MutableRefObject<string>;
}

export default function CreateTechForm({
  form,
  isTechUpdate,
  setIsTechUpdate,
  imageURL,
  setImageURL,
  formRef,
  technologyInputRef,
  image_Delete_ID,
  categoryID,
}: CreateTechFormProps) {

  const router = useRouter();
  const queryClient = useQueryClient();

  const userData = useAppSelector((state) => state.auth.userData);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
  } = form;

  // Image Upload
  function handleImage(e: React.ChangeEvent<HTMLInputElement>) {
    if (!e.target.files?.length) return;

    const file = e.target.files[0];

    if (!file.type.startsWith("image/")) {
      toast({
        variant: "destructive",
        title: "Please select a valid image.",
      });
      return;
    }

    const url = URL.createObjectURL(file);

    setValue("image", file);
    setImageURL(url);

    e.target.value = "";
  }

  // Create Technology Mutation
  const createCategoryMutation = useMutation({
    mutationFn: async (formData: FormData) =>
      api.post({
        url: routes.createTechnology,
        data: formData,
      }),

    onSuccess: (response) => {
      reset();
      setImageURL("");
      image_Delete_ID.current = "";
      categoryID.current = "";
      setIsTechUpdate(false);

      queryClient.invalidateQueries({
        queryKey: ["technologies"],
      });

      router.push("/");

      toast({
        variant: "default",
        title: response?.message,
      });
    },

    onError: (error: any) => {
      toast({
        variant: "destructive",
        title: error?.message || "Something went wrong.",
      });
    },
  });

  // Update Mutation
  // Connect your actual update API here when its route is available.
  const updateCategoryMutation = useMutation({
    mutationFn: async (_formData: FormData) => {
      throw new Error(
        "Update API is not configured. Connect your update endpoint."
      );
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["technologies"],
      });

      reset();
      setImageURL("");
      image_Delete_ID.current = "";
      categoryID.current = "";
      setIsTechUpdate(false);

      toast({
        title: "Technology updated successfully.",
      });
    },

    onError: (error: any) => {
      toast({
        variant: "destructive",
        title: error?.message || "Unable to update technology.",
      });
    },
  });

  // Form Submit
  const submit = async (data: any) => {
    const formData = new FormData();

    if (data.image) {
      formData.append("image", data.image);
      formData.append("userId", userData?._id || "");
      formData.append("folder", "kwikdocs/technologies");
    }

    if (data.name) {
      formData.append("name", data.name);
    }

    if (data.techType) {
      formData.append("techType", data.techType);
    }

    if (data.description) {
      formData.append("description", data.description);
    }

    if (data.deleteImage) {
      formData.append(
        "removeImageId",
        data.deleteImage.current
      );
    }

    if (isTechUpdate) {
      // Include the technology ID for the update endpoint.
      formData.append("technologyId", categoryID.current);

      updateCategoryMutation.mutate(formData);
    } else {
      createCategoryMutation.mutate(formData);
    }
  };

  const isSubmitting =
    createCategoryMutation.isPending ||
    updateCategoryMutation.isPending;

  return (
    <div ref={formRef}>
      <form
        onSubmit={handleSubmit(submit)}
        className="overflow-hidden rounded-2xl border border-slate-700/70 bg-[#111827] shadow-xl shadow-black/20"
      >

        {/* Form Header */}
        <div className="border-b border-slate-700/70 px-5 py-5 sm:px-7">
          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
              <FiPlus size={22} />
            </div>

            <div>
              <h2 className="text-lg font-semibold">
                {isTechUpdate
                  ? "Update Technology"
                  : "Create Technology"}
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Add technology details and configure its category.
              </p>
            </div>

          </div>
        </div>

        {/* Form Fields */}
        <div className="space-y-6 p-5 sm:p-7">

          {/* Technology Name */}
          <div>
            <Label
              htmlFor="technology"
              className="mb-2 block text-sm font-medium text-slate-200"
            >
              Technology Name
            </Label>

            <Input
              id="technology"
              {...register("name", { required: true })}
              ref={(element) => {
                register("name").ref(element);
                technologyInputRef.current = element;
              }}
              className="h-12 w-full rounded-xl border-slate-700 bg-[#0b1220] px-4 text-slate-100 placeholder:text-slate-500 focus-visible:border-indigo-500 focus-visible:ring-indigo-500/30"
              placeholder="e.g. React, Node.js, MongoDB"
            />
          </div>

          {/* Description */}
          <div>
            <Label
              htmlFor="description"
              className="mb-2 block text-sm font-medium text-slate-200"
            >
              Description
            </Label>

            <Textarea
              id="description"
              {...register("description", { required: true })}
              className="min-h-32 w-full resize-none rounded-xl border-slate-700 bg-[#0b1220] px-4 py-3 text-slate-100 placeholder:text-slate-500 focus-visible:border-indigo-500 focus-visible:ring-indigo-500/30"
              placeholder="Write a short description about this technology..."
            />
          </div>

          {/* Technology Type */}
          <div>
            <Label
              htmlFor="techType"
              className="mb-2 block text-sm font-medium text-slate-200"
            >
              Technology Type
            </Label>

            <select
              id="techType"
              {...register("techType", { required: true })}
              className="h-12 w-full cursor-pointer rounded-xl border border-slate-700 bg-[#0b1220] px-4 text-sm text-slate-200 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            >
              <option hidden value="">
                Select Technology Type
              </option>

              {technologyEnums?.map((tech, index) => (
                <option key={tech + index} value={tech}>
                  {tech}
                </option>
              ))}
            </select>
          </div>

          {/* Image Upload */}
          <section>
            <h3 className="mb-2 text-sm font-medium text-slate-200">
              Technology Image
            </h3>

            {!imageURL && (
              <label className="group flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-700 bg-[#0b1220] px-5 py-10 text-center transition hover:border-indigo-500 hover:bg-indigo-500/5">

                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400 transition group-hover:scale-110">
                  <FiUploadCloud size={28} />
                </div>

                <p className="text-sm font-medium text-slate-200">
                  Click to upload an image
                </p>

                <p className="mt-2 text-xs text-slate-500">
                  Upload an image for this technology
                </p>

                <Input
                  onChange={handleImage}
                  type="file"
                  accept="image/*"
                  className="hidden"
                />

              </label>
            )}

            {imageURL && (
              <div className="rounded-xl border border-slate-700 bg-[#0b1220] p-5">
                <div className="flex flex-col items-center gap-4">

                  <div className="relative">
                    <Image
                      width={300}
                      height={300}
                      className="aspect-square w-48 rounded-xl border border-slate-700 object-cover shadow-lg"
                      src={imageURL}
                      alt="Technology preview"
                    />

                    <button
                      type="button"
                      onClick={() => {
                        setImageURL("");

                        if (isTechUpdate) {
                          setValue("deleteImage", image_Delete_ID);
                        }

                        setValue("image", "");
                      }}
                      className="absolute -right-3 -top-3 flex h-8 w-8 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-300 shadow-lg transition hover:bg-red-500 hover:text-white"
                    >
                      <FiX size={17} />
                    </button>
                  </div>

                  <p className="text-xs text-emerald-400">
                    Image selected successfully
                  </p>

                </div>
              </div>
            )}
          </section>
        </div>

        {/* Form Actions */}
        <div className="flex flex-wrap items-center gap-3 border-t border-slate-700/70 bg-[#0d1422] px-5 py-5 sm:px-7">

          <Button
            type="submit"
            disabled={isSubmitting}
            className="h-11 min-w-32 rounded-xl bg-indigo-600 px-6 font-medium text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-500 disabled:opacity-50"
          >
            <FiPlus className="mr-2" size={17} />

            {isSubmitting
              ? "Processing..."
              : isTechUpdate
                ? "Update"
                : "Create"}
          </Button>

          {isTechUpdate && (
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setImageURL("");
                reset();

                image_Delete_ID.current = "";
                categoryID.current = "";

                setIsTechUpdate(false);
              }}
              className="h-11 rounded-xl border-slate-700 bg-transparent px-6 text-slate-300 hover:bg-slate-800 hover:text-white"
            >
              Cancel
            </Button>
          )}

        </div>
      </form>
    </div>
  );
}

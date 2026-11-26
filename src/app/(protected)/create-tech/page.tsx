
"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";

import CreateTechForm from "@/components/CreateTechForm";
import TechnologyList from "@/components/TechnologyList";

const CreateTech = () => {
  // Shared React Hook Form instance
  const form = useForm<any>();

  // Shared states
  const [isTechUpdate, setIsTechUpdate] = useState(false);
  const [imageURL, setImageURL] = useState("");

  // Shared refs
  const formRef = useRef<HTMLDivElement>(null);
  const technologyInputRef = useRef<HTMLInputElement>(null);

  const image_Delete_ID = useRef("");
  const categoryID = useRef("");

  return (
    <div className="mx-auto max-w-7xl space-y-8">

      {/* Create / Update Technology Form */}
      <CreateTechForm
        form={form}
        isTechUpdate={isTechUpdate}
        setIsTechUpdate={setIsTechUpdate}
        imageURL={imageURL}
        setImageURL={setImageURL}
        formRef={formRef}
        technologyInputRef={technologyInputRef}
        image_Delete_ID={image_Delete_ID}
        categoryID={categoryID}
      />

      {/* Technology List */}
      <TechnologyList
        form={form}
        isTechUpdate={isTechUpdate}
        setIsTechUpdate={setIsTechUpdate}
        setImageURL={setImageURL}
        formRef={formRef}
        technologyInputRef={technologyInputRef}
        image_Delete_ID={image_Delete_ID}
        categoryID={categoryID}
      />

    </div>
  );
};

export default CreateTech;

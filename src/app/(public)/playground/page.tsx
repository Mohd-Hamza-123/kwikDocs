"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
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
import usePlayground from "@/hooks/use-playground";
import useCurrentUser from "@/hooks/use-current-user";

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

export default function PlaygroundPage() {
  const router = useRouter();

  const { createProject } = usePlayground()
  const userData = useCurrentUser()
  const [search, setSearch] = useState("");
  const [openCreateDialog, setOpenCreateDialog] = useState(false);

  // New playground form
  const [title, setTitle] = useState("");
  const [language, setLanguage] = useState("");
  const [description, setDescription] = useState("");

  const filteredPlaygrounds = savedPlaygrounds.filter((playground) =>
    playground.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreatePlayground = async () => {

    if (!title.trim() || !language) {
      return;
    }

    // Later this can be replaced with your API call.
    console.log({
      title,
      language,
      description,
    });

    // Example:
    const project = await createProject({
      title,
      techStack: language,
      description,
      views : 0,
      user : userData._id 
    });

    console.log(project)
    // router.push(`/playground/${playground.id}`);

    setOpenCreateDialog(false);

    // Reset form
    setTitle("");
    setLanguage("");
    setDescription("");
  };

  const handleOpenPlayground = (id: string) => {
    router.push(`/playground/${id}`);
  };

  return (
    <main className="min-h-screen bg-[#0d1117] text-white">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-14">
        {/* Header */}
        <div className="mb-10">
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
              <Code2 size={23} />
            </div>

            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Playground
            </h1>
          </div>

          <p className="max-w-2xl text-sm leading-6 text-gray-400 sm:text-base">
            Write, run and experiment with code directly in your browser.
            Create a new playground or continue working on one of your saved
            projects.
          </p>
        </div>

        {/* Create New Playground */}
        <section className="mb-10">
          <button
            onClick={() => setOpenCreateDialog(true)}
            className="group flex w-full items-center justify-between rounded-2xl border border-gray-800 bg-[#151b23] p-5 text-left transition hover:border-indigo-500/50 hover:bg-[#181f29] sm:p-6"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-500 text-white shadow-lg shadow-indigo-500/20 transition group-hover:scale-105">
                <Plus size={24} />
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

            <ExternalLink
              size={18}
              className="text-gray-500 transition group-hover:text-indigo-400"
            />
          </button>
        </section>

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
      </div>

      {/* Create Playground Dialog */}
      <Dialog
        open={openCreateDialog}
        onOpenChange={setOpenCreateDialog}
      >
        <DialogContent className="border-gray-800 bg-[#11161d] text-white sm:max-w-[480px]">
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
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="h-10 w-full rounded-lg border border-gray-800 bg-[#0d1117] px-3 text-sm text-white outline-none placeholder:text-gray-600 transition focus:border-indigo-500"
              />
            </div>

            {/* Language */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-200">
                Language
              </label>

              <Select value={language} onValueChange={setLanguage}>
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
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="w-full resize-none rounded-lg border border-gray-800 bg-[#0d1117] px-3 py-2.5 text-sm text-white outline-none placeholder:text-gray-600 transition focus:border-indigo-500"
              />
            </div>
          </div>

          <DialogFooter className="gap-2">
            <button
              type="button"
              onClick={() => setOpenCreateDialog(false)}
              className="rounded-lg border border-gray-800 px-4 py-2 text-sm font-medium text-gray-300 transition hover:bg-gray-800"
            >
              Cancel
            </button>

            <button
              type="button"
              disabled={!title.trim() || !language}
              onClick={handleCreatePlayground}
              className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Create Playground
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  );
}
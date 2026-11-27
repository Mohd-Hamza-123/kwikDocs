import CreateProject from "@/components/playground/CreateProject";
import SavedProject from "@/components/playground/SavedProject";

export default function PlaygroundPage() {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[320px_minmax(0,1fr)] lg:items-start">
      <CreateProject />
      <SavedProject />
    </div>
  );
}

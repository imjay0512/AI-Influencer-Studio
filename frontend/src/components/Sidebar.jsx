import Button from "./ui/Button";
export default function Sidebar() {
  return (
    <aside className="w-72 bg-zinc-900 border-r border-zinc-800 p-6">

      <h1 className="text-2xl font-bold mb-10">
        AI Influencer Studio
      </h1>

      <Button className="w-full">
  + New Character
</Button>

      <div className="mt-10">

        <p className="text-zinc-400 text-sm mb-4">
          Recent Projects
        </p>

        <div className="space-y-3">

          <div className="bg-zinc-800 rounded-lg p-3 cursor-pointer hover:bg-zinc-700 transition">
            Kavya
          </div>

          <div className="bg-zinc-800 rounded-lg p-3 cursor-pointer hover:bg-zinc-700 transition">
            Riya
          </div>

          <div className="bg-zinc-800 rounded-lg p-3 cursor-pointer hover:bg-zinc-700 transition">
            Ananya
          </div>

        </div>

      </div>

    </aside>
  );
}
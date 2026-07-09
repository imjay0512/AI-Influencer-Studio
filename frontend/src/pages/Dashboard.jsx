import Card from "../components/ui/Card";
export default function Dashboard({ onCreate }) {
  return (
    <main className="flex-1 bg-zinc-950 p-8 overflow-auto">

      <h1 className="text-4xl font-bold">
        Characters
      </h1>

      <p className="text-zinc-400 mt-2">
        Create and manage your AI influencers.
      </p>

      <div className="grid grid-cols-3 gap-6 mt-10">

        <Card
  onClick={onCreate}
  className="h-72 flex flex-col justify-center items-center cursor-pointer hover:border-blue-500 transition"
>

  <div className="text-6xl">
    +
  </div>

  <p className="mt-5 text-lg font-semibold">
    Create Character
  </p>

</Card>

      </div>

    </main>
  );
}
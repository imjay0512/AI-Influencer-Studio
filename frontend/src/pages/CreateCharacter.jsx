import { useState } from "react";

export default function CreateCharacter() {
  const [character, setCharacter] = useState({
    name: "",
    age: "",
    nationality: "",
    gender: "",
  });

  const handleChange = (e) => {
    setCharacter({
      ...character,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <main className="flex-1 bg-zinc-950 p-8 overflow-auto">

      <h1 className="text-4xl font-bold">
        Create Character
      </h1>

      <p className="text-zinc-400 mt-2 mb-8">
        Configure your AI influencer.
      </p>

      <div className="max-w-xl space-y-5">

        <input
          className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3"
          placeholder="Character Name"
          name="name"
          value={character.name}
          onChange={handleChange}
        />

        <input
          className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3"
          placeholder="Age"
          name="age"
          value={character.age}
          onChange={handleChange}
        />

        <input
          className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3"
          placeholder="Nationality"
          name="nationality"
          value={character.nationality}
          onChange={handleChange}
        />

        <select
          className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3"
          name="gender"
          value={character.gender}
          onChange={handleChange}
        >
          <option value="">Select Gender</option>
          <option>Female</option>
          <option>Male</option>
        </select>

        <button className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-xl font-semibold">
          Save Character
        </button>

      </div>

    </main>
  );
}
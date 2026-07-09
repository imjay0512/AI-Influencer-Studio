import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import CreateCharacter from "./pages/CreateCharacter";

function App() {
  const [page, setPage] = useState("dashboard");

  return (
    <div className="flex h-screen bg-zinc-950 text-white">
      <Sidebar />

      {page === "dashboard" && (
        <Dashboard onCreate={() => setPage("create")} />
      )}

      {page === "create" && (
        <CreateCharacter />
      )}
    </div>
  );
}

export default App;
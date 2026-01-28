import { useState } from "react";
import Login from "./login";
import Signup from "./Signup";
import Dashboard from "./Dashboard";

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("login");

  if (!user) {
    if (page === "signup") {
      return <Signup setPage={setPage} />;
    }
    return <Login setUser={setUser} setPage={setPage} />;
  }

  return <Dashboard user={user} setUser={setUser} />;
}

export default App;


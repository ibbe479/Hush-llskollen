import { useState } from "react";
import Supabase from "./Supabase";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <Supabase />
    </div>
  );
}

export default App;

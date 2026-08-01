import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_KEY,
);

function Supabase() {
  const [status, setStatus] = useState("");

  async function sparaAnvandare() {
    const { error } = await supabase
      .from("user")
      .insert({
        user_name: "ibbe",
        salary_date: "2026-07-25",
        salary_amount: 20000,
        email: "ibbe",
      })
      .select();

    if (error) {
      setStatus("Något gick fel: " + error.message);
    } else {
      setStatus("Det gick att spara");
    }
  }

  return (
    <div>
      <button onClick={sparaAnvandare}>Spara användare</button>
      <p>{status}</p>
    </div>
  );
}
export default Supabase;

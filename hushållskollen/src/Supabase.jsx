import { useState } from "react";
import { createClient } from '@supabase/supabase-js'

function Supabase() {
const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
         // Make a request
const { error } = await supabase
  .from('user')
  .insert({ user_name: 'ibbe', household_id: '123', salary_date: 25, salary_amount:20000 }).select()

}
export default Supabase
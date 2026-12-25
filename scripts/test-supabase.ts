import { createClient } from "@supabase/supabase-js";

async function getFiles() {
  const supabase = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_ANON_KEY!
  );

  const { data } = await supabase.storage.from("pdfs").list();

  console.log(data);
}

getFiles().catch(console.error);

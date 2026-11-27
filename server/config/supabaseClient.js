import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config();

const clean = (v = "") => v.trim().replace(/^["']|["']$/g, "");

let supabaseUrl = clean(process.env.SUPABASE_URL);
try {
  supabaseUrl = new URL(supabaseUrl).origin;
} catch {
}
const supabaseKey = clean(process.env.SUPABASE_KEY);

export const supabase = createClient(supabaseUrl, supabaseKey);
export const BUCKET = "game-images";
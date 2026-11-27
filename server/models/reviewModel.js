import { supabase } from "../config/supabaseClient.js";

export const ReviewModel = {
  async getAll({ genre } = {}) {
    let query = supabase
      .from("reviews")
      .select("*")
      .order("created_at", { ascending: false });
    if (genre) query = query.ilike("genre", genre.replace(/[\\%_]/g, "\\$&"));
    const { data, error } = await query;
    if (error) throw error;
    return data;
  },

  async getById(id) {
    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .eq("id", id)
      .single();
    if (error) throw error;
    return data;
  },

  async create(payload) {
    const { data, error } = await supabase
      .from("reviews")
      .insert([payload])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async update(id, payload) {
    const { data, error } = await supabase
      .from("reviews")
      .update(payload)
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async remove(id) {
    const { error } = await supabase.from("reviews").delete().eq("id", id);
    if (error) throw error;
    return { message: "Review deleted successfully" };
  },
};

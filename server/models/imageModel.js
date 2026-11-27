import crypto from "crypto";
import { supabase, BUCKET } from "../config/supabaseClient.js";

export const ImageModel = {
  // Upload file (buffer dari multer) ke Supabase Storage, kembalikan URL publik
  async upload(file) {
    const ext = file.mimetype.split("/")[1].replace("jpeg", "jpg");
    const path = `${Date.now()}-${crypto.randomUUID()}.${ext}`;
    const { error } = await supabase.storage
      .from(BUCKET)
      .upload(path, file.buffer, { contentType: file.mimetype, upsert: false });
    if (error) throw error;
    const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
    return data.publicUrl;
  },
};

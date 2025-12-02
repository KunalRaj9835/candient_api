const supabase = require("../config/db");


async function uploadToSupabase(file, folder = "") {
  if (!file) return null;

  const filePath = `${folder}/${Date.now()}-${file.originalname}`;

  const { error } = await supabase.storage
    .from("resumes")
    .upload(filePath, file.buffer, {
      contentType: file.mimetype,
      upsert: false,
    });

  if (error) throw error;

  const { data: publicURL } = supabase.storage
    .from("resumes")
    .getPublicUrl(filePath);

  return publicURL.publicUrl;
}

module.exports = uploadToSupabase;

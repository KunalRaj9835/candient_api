const supabase = require("../config/db");

exports.getAllJobs = async (req, res) => {
  const { data, error } = await supabase
    .from("jobs")
    .select("id, title, short_description, experience,  place")
    .order("created_at", { ascending: false });

  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
};

exports.getJobById = async (req, res) => {
  const { id } = req.params;

  const { data, error } = await supabase
    .from("jobs")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return res.status(404).json({ error: "Job not found" });

  res.json(data);
};

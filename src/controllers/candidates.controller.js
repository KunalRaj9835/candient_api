const { v4: uuidv4 } = require("uuid");
const supabase = require("../config/db");
const uploadToSupabase = require("../utils/uploadToSupabase");

exports.applyForJob = async (req, res) => {
  try {
    const { job_id, name, email, qualification, stream, passing_year } =
      req.body;

    const files = req.files;

    if (!files?.resume)
      return res.status(400).json({ error: "Resume is required" });

    const application_uuid = uuidv4();

    // Upload files
    const resume_url = await uploadToSupabase(files.resume[0], application_uuid);
    const cover_letter_url = await uploadToSupabase(
      files.cover_letter?.[0],
      application_uuid
    );
    const other_document_url = await uploadToSupabase(
      files.other_document?.[0],
      application_uuid
    );

    // Insert into DB
    const { error } = await supabase.from("candidates").insert([
      {
        application_uuid,
        job_id,
        name,
        email,
        qualification,
        stream,
        passing_year,
        resume_url,
        cover_letter_url,
        other_document_url,
        payment_status: "paid",
      },
    ]);

    if (error) throw error;

    res.json({
      success: true,
      application_uuid,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
};

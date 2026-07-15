const db = require("../config/db");

const uploadResume = (req, res) => {

  const { user_id } = req.body;

  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "No Resume Uploaded"
    });
  }

  const filename = req.file.filename;
  const filepath = req.file.path;

  db.query(
    "INSERT INTO resumes(user_id, filename, filepath) VALUES (?, ?, ?)",
    [user_id, filename, filepath],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        success: true,
        message: "Resume Uploaded Successfully",
        data: {
          filename,
          filepath
        }
      });

    }
  );

};

module.exports = {
  uploadResume,
};
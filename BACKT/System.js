const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const app = express();

// ================= MIDDLEWARE =================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ================= CREATE UPLOADS FOLDER =================
const uploadPath = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath);
  console.log("Uploads folder created ✅");
}

// ================= SERVE FILES =================
app.use("/uploads", express.static(uploadPath));

// ================= DB CONNECTION =================
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "trip"
});

db.connect((err) => {
  if (err) console.log("DB Error ❌:", err);
  else console.log("Connected to MySQL ✅");
});

// ================= MULTER =================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + path.extname(file.originalname);
    cb(null, uniqueName);
  }
});

const upload = multer({ storage });

const axios = require("axios");

let otpStore = {}; // store OTP temporarily

// 📲 SEND OTP (FIXED)
app.post("/send-otp", async (req, res) => {
  const { mobile } = req.body;

  const otp = Math.floor(100000 + Math.random() * 900000);
  otpStore[mobile] = otp;

  try {
    const response = await axios.post(
      "https://www.fast2sms.com/dev/bulkV2",
      {
        route: "otp",
        variables_values: otp,
        numbers: mobile,
      },
      {
        headers: {
          authorization: "IR1QjqEy93AJg0oxKuWcdSGiOe2YN8DFXlTV6brnZP4vspLaMfoHKTQdzPDsjvRwbiBFM0fS7mY9pcg5", // 🔥 PUT YOUR KEY HERE
          "Content-Type": "application/json",
        },
      }
    );

    console.log("OTP Response:", response.data);

    res.json({ success: true });

  } catch (err) {
    console.error("OTP ERROR:", err.response?.data || err.message);

    res.status(500).json({ error: "OTP failed ❌" });
  }
});

app.put(
  "/tourism/:id",
  upload.fields([
    { name: "images" },
    { name: "videos" }
  ]),
  (req, res) => {

    const { id } = req.params;

    db.query(
      "SELECT * FROM tourism WHERE id=?",
      [id],
      (err, results) => {

        if (err) {
          return res.status(500).json(err);
        }

        if (results.length === 0) {
          return res.status(404).json({
            error: "Tourism not found"
          });
        }

        const oldData = results[0];

        let oldImages = [];
        let oldVideos = [];

        try {
          oldImages = JSON.parse(oldData.images || "[]");
        } catch {
          oldImages = [];
        }

        try {
          oldVideos = JSON.parse(oldData.videos || "[]");
        } catch {
          oldVideos = [];
        }

        const {
          title,
          description,
          address,
          map_link,
          price,
          extra_details,
          place_type,
          host_name,
          host_mobile,
          facilities,
          check_in,
          check_out,
          max_guests,
          remainingImages,
          remainingVideos
        } = req.body;

        let finalImages = [];
        let finalVideos = [];

        try {
          finalImages = JSON.parse(
            remainingImages || "[]"
          );
        } catch {
          finalImages = [];
        }

        try {
          finalVideos = JSON.parse(
            remainingVideos || "[]"
          );
        } catch {
          finalVideos = [];
        }

        const newImages =
          req.files?.images?.map(
            file => file.filename
          ) || [];

        const newVideos =
          req.files?.videos?.map(
            file => file.filename
          ) || [];

        finalImages = [
          ...finalImages,
          ...newImages
        ];

        finalVideos = [
          ...finalVideos,
          ...newVideos
        ];

        const sql = `
          UPDATE tourism SET
          title=?,
          description=?,
          address=?,
          map_link=?,
          price=?,
          extra_details=?,
          place_type=?,
          host_name=?,
          host_mobile=?,
          facilities=?,
          check_in=?,
          check_out=?,
          max_guests=?,
          images=?,
          videos=?
          WHERE id=?
        `;

        db.query(
          sql,
          [
            title,
            description,
            address,
            map_link,
            price,
            extra_details,
            place_type,
            host_name,
            host_mobile,
            facilities,
            check_in,
            check_out,
            max_guests,
            JSON.stringify(finalImages),
            JSON.stringify(finalVideos),
            id
          ],
          (err) => {

            if (err) {
              console.error(err);
              return res.status(500).json(err);
            }

            res.json({
              success: true,
              message: "Updated Successfully ✅"
            });
          }
        );
      }
    );
  }
);

// GET ALL FAMOUS SITES
app.get("/famous-sites", (req, res) => {
  db.query(
    "SELECT * FROM famous_sites ORDER BY country,title",
    (err, results) => {
      if (err) return res.status(500).json(err);

      res.json(results);
    }
  );
});

// GET BY COUNTRY
app.get("/famous-sites/country/:country", (req, res) => {

  const country = decodeURIComponent(req.params.country);

  db.query(
    "SELECT * FROM famous_sites WHERE country=?",
    [country],
    (err, results) => {

      if (err)
        return res.status(500).json(err);

      res.json(results);
    }
  );
}); 

app.get("/famous-sites/:id", (req, res) => {

  const { id } = req.params;

  db.query(
    "SELECT * FROM famous_sites WHERE id=?",
    [id],
    (err, result) => {

      if (err)
        return res.status(500).json(err);

      if (result.length === 0)
        return res.status(404).json({
          error: "Not Found"
        });

      res.json(result[0]);
    }
  );
});


app.post("/add-review", (req, res) => {
  const { tourism_id, user_name, rating, comment } = req.body;

  const sql = `
    INSERT INTO reviews (tourism_id, user_name, rating, comment)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [tourism_id, user_name, rating, comment], (err) => {
    if (err) return res.status(500).json(err);

    // 🔥 update average rating
    const updateSql = `
      UPDATE tourism 
      SET rating = (
        SELECT AVG(rating) FROM reviews WHERE tourism_id = ?
      ),
      review_count = (
        SELECT COUNT(*) FROM reviews WHERE tourism_id = ?
      )
      WHERE id = ?
    `;

    db.query(updateSql, [tourism_id, tourism_id, tourism_id]);

    res.json({ message: "Review added" });
  });
});

app.get("/top-reviewed", (req, res) => {
  const sql = `
    SELECT * FROM tourism 
    ORDER BY rating DESC, review_count DESC 
    LIMIT 5
  `;

  db.query(sql, (err, result) => {
    res.json(result);
  });
});

app.get("/top-wishlist", (req, res) => {
  const sql = `
    SELECT * FROM tourism 
    ORDER BY wishlist_count DESC 
    LIMIT 5
  `;

  db.query(sql, (err, result) => {
    res.json(result);
  });
});

// ================= TOURIST LOGIN =================
app.post('/tourlogin', (req, res) => {

  const { input, password } = req.body;

  const sql =
    "SELECT * FROM tourist WHERE (email=? OR mobile=?) AND password=?";

  db.query(
    sql,
    [input, input, password],
    (err, results) => {

      if (err) {
        return res.status(500).json({
          error: "Database error"
        });
      }

      if (results.length > 0) {

        const user = {
          ...results[0],
          role: "tourist",
          input: input
        };

        res.json({
          message: "Login success",
          user
        });

      } else {

        res.status(401).json({
          error: "Invalid credentials"
        });

      }
    }
  );
});

// ================= HOST LOGIN =================
app.post('/hostlogin', (req, res) => {

  const { input, password } = req.body;

  const sql =
    "SELECT * FROM provider WHERE (email=? OR mobile=?) AND password=?";

  db.query(
    sql,
    [input, input, password],
    (err, results) => {

      if (err) {
        return res.status(500).json({
          error: "Database error"
        });
      }

      if (results.length > 0) {

        const user = {
          ...results[0],
          role: "host",
          input: input
        };

        res.json({
          message: "Host login success",
          user
        });

      } else {

        res.status(401).json({
          error: "Invalid credentials"
        });

      }
    }
  );
});

// ================= PROFILE =================
app.post("/profile", (req, res) => {

  const { input } = req.body;

  // First check tourist table
  const touristSql =
    "SELECT *, 'tourist' AS role FROM tourist WHERE email=? OR mobile=?";

  db.query(
    touristSql,
    [input, input],
    (err, touristResult) => {

      if (err) {
        return res.status(500).json({
          error: "Database error"
        });
      }

      if (touristResult.length > 0) {
        return res.json(touristResult[0]);
      }

      // Check provider table
      const hostSql =
        "SELECT *, 'host' AS role FROM provider WHERE email=? OR mobile=?";

      db.query(
        hostSql,
        [input, input],
        (err, hostResult) => {

          if (err) {
            return res.status(500).json({
              error: "Database error"
            });
          }

          if (hostResult.length > 0) {
            return res.json(hostResult[0]);
          }

          return res.status(404).json({
            error: "User not found"
          });

        }
      );
    }
  );
}); 

// ================= TOURIST REGISTER =================
app.post('/tourreg', (req, res) => {
  const { name, mobile, email, password } = req.body;

  const sql = "INSERT INTO tourist (name, email, mobile, password) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, email, mobile, password], (err) => {
    if (err) return res.status(500).json({ error: "DB error" });

    res.json({ message: "Tourist registered successfully ✅" });
  });
});

// ================= HOST REGISTER =================
app.post('/hostreg', (req, res) => {
  const { name, email, mobile, password } = req.body;

  const sql = "INSERT INTO provider (name, email, mobile, password) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, email, mobile, password], (err) => {
    if (err) return res.status(500).json({ error: "DB error" });

    res.json({ message: "Host registered successfully ✅" });
  });
});

// ================= POST TOURISM (SINGLE TABLE) =================

app.get(
  "/host-famous-sites/:mobile",
  (req, res) => {

    const mobile = req.params.mobile;

    db.query(
      "SELECT * FROM famous_sites WHERE host_mobile=? ORDER BY id DESC",
      [mobile],
      (err, result) => {

        if (err) {
          console.log(err);
          return res.status(500).json(err);
        }

        res.json(result);

      }
    );

  }
);

app.delete(
  "/famous-sites/:id",
  (req, res) => {

    const id = req.params.id;

    db.query(
      "DELETE FROM famous_sites WHERE id=?",
      [id],
      (err, result) => {

        if (err) {
          console.log(err);
          return res.status(500).json(err);
        }

        res.json({
          success: true,
          message: "Deleted Successfully"
        });

      }
    );

  }
);

app.post(
  "/post-famous-site",
  (req, res) => {

    const {

      title,
      description,
      country,
      state_region,
      city,
      category,
      recognition_type,
      image,
      video,
      map_link,
      latitude,
      longitude,
      entry_fee,
      best_time,
      established_year,
      visitors_per_year,

      host_name,
      host_mobile

    } = req.body;

    db.query(

      `INSERT INTO famous_sites
      (
        title,
        description,
        country,
        state_region,
        city,
        category,
        recognition_type,
        image,
        video,
        map_link,
        latitude,
        longitude,
        entry_fee,
        best_time,
        established_year,
        visitors_per_year,
        host_name,
        host_mobile
      )
      VALUES
      (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,

      [

        title,
        description,
        country,
        state_region,
        city,
        category,
        recognition_type,
        image,
        video,
        map_link,
        latitude,
        longitude,
        entry_fee,
        best_time,
        established_year,
        visitors_per_year,
        host_name,
        host_mobile

      ],

      (err, result) => {

        if (err) {

          console.log(err);

          return res
            .status(500)
            .json(err);

        }

        res.json({
          success: true,
          message:
            "Famous Site Added Successfully"
        });

      }

    );

  }
);

app.delete("/tourism/:id", (req, res) => {

  const { id } = req.params;

  db.query(
    "DELETE FROM tourism WHERE id=?",
    [id],
    (err) => {

      if (err) {
        return res.status(500).json({
          error: "Delete Failed"
        });
      }

      res.json({
        success: true,
        message: "Tourism Deleted Successfully"
      });
    }
  );
});

// ================= POST TOURISM (SINGLE TABLE) =================
app.post(
  "/post-tourism",
  upload.fields([
    { name: "images" },
    { name: "videos" }
  ]),
  (req, res) => {

    const {
      title,
      description,
      address,
      mapLink,
      price,
      details,
      placeType,
      hostName,
      hostMobile,
      facilities,
      checkIn,
      checkOut,
      maxGuests
    } = req.body;

    const imageFiles =
      req.files?.images?.map(file => file.filename) || [];

    const videoFiles =
      req.files?.videos?.map(file => file.filename) || [];

    const sql = `
      INSERT INTO tourism
      (
        title,
        description,
        address,
        map_link,
        price,
        extra_details,
        images,
        videos,
        place_type,
        host_name,
        host_mobile,
        facilities,
        check_in,
        check_out,
        max_guests
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
      sql,
      [
        title,
        description,
        address,
        mapLink,
        price,
        details,
        JSON.stringify(imageFiles),
        JSON.stringify(videoFiles),
        placeType,
        hostName,
        hostMobile,
        facilities,
        checkIn,
        checkOut,
        maxGuests
      ],
      (err) => {
        if (err) {
          console.error("Insert Error:", err);
          return res.status(500).json({
            error: "Insert failed ❌"
          });
        }

        res.json({
          success: true,
          message: "Tourism posted successfully ✅"
        });
      }
    );
  }
);

app.get("/tourism", (req, res) => {
  db.query("SELECT * FROM tourism ORDER BY id DESC", (err, results) => {
    if (err) return res.status(500).json({ error: "Fetch failed" });

    const data = results.map(row => {

      try {
        row.images = row.images ? JSON.parse(row.images) : [];
      } catch {
        row.images = [];
      }

      try {
        row.videos = row.videos ? JSON.parse(row.videos) : [];
      } catch {
        row.videos = [];
      }

      return row;
    });

    res.json(data);
  });
});

app.get("/tourism/:id", (req, res) => {
  const { id } = req.params;

  db.query(
    "SELECT * FROM tourism WHERE id=?",
    [id],
    (err, results) => {

      if (err)
        return res.status(500).json({ error: "Error" });

      if (results.length === 0)
        return res.status(404).json({ error: "Not found" });

      const row = results[0];

      try {
        row.images = row.images ? JSON.parse(row.images) : [];
      } catch {
        row.images = [];
      }

      try {
        row.videos = row.videos ? JSON.parse(row.videos) : [];
      } catch {
        row.videos = [];
      }

      res.json(row);
    }
  );
});

app.get("/tourism/type/:type", (req, res) => {

  const type = decodeURIComponent(req.params.type);

  db.query(
    "SELECT * FROM tourism WHERE place_type=?",
    [type],
    (err, results) => {

      if (err)
        return res.status(500).json(err);

      const data = results.map(row => {

        try {
          row.images = row.images ? JSON.parse(row.images) : [];
        } catch {
          row.images = [];
        }

        try {
          row.videos = row.videos ? JSON.parse(row.videos) : [];
        } catch {
          row.videos = [];
        }

        return row;
      });

      res.json(data);
    }
  );
});

app.get("/host-tourism/:mobile", (req, res) => {

  const mobile = req.params.mobile;

  const sql =
    "SELECT * FROM tourism WHERE host_mobile=? ORDER BY id DESC";

  db.query(
    sql,
    [mobile],
    (err, result) => {

      if (err) {
        console.error(err);
        return res.status(500).json(err);
      }

      res.json(result);
    }
  );
});

// ================= START SERVER =================
app.listen(3009, () => {
  console.log("🚀 Server running on port 3009");
});
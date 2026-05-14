require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const app = express();

// =====================
// MODELS
// =====================
const User = require("./models/user.model");
const Note = require("./models/note.model");

// =====================
// MIDDLEWARE
// =====================
app.use(express.json());
app.use(cors({ origin: "*" }));

// =====================
// MONGODB CONNECTION
// =====================
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("MongoDB Error:", err));

// =====================
// AUTHENTICATE TOKEN
// =====================
function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];

  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      error: true,
      message: "Access token required",
    });
  }

  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({
        error: true,
        message: "Invalid token",
      });
    }

    req.user = user;
    next();
  });
}

// =====================
// TEST ROUTE
// =====================
app.get("/", (req, res) => {
  res.json({
    message: "API Working",
  });
});

//Backend Ready !!!



// =====================
// CREATE ACCOUNT
// =====================
app.post("/create-account", async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    if (!fullName || !email || !password) {
      return res.status(400).json({
        error: true,
        message: "All fields are required",
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        error: true,
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      fullName,
      email,
      password: hashedPassword,
    });

    await user.save();

    const accessToken = jwt.sign(
      { userId: user._id },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: "1h" }
    );

    return res.json({
      error: false,
      message: "Registration successful",
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
      },
      accessToken,
    });

  } catch (error) {
    return res.status(500).json({
      error: true,
      message: "Internal server error",
    });
  }
});

// =====================
// LOGIN
// =====================
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: true,
        message: "Email and password are required",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        error: true,
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        error: true,
        message: "Invalid credentials",
      });
    }

    const accessToken = jwt.sign(
      { userId: user._id },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: "1h" }
    );

    return res.json({
      error: false,
      message: "Login successful",
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
      },
      accessToken,
    });

  } catch (error) {
    return res.status(500).json({
      error: true,
      message: "Internal server error",
    });
  }
});

// =====================
// GET USER
// =====================
app.get("/get-user", authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;

    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({
        error: true,
        message: "User not found",
      });
    }

    return res.json({
      error: false,
      message: "User fetched successfully",
      user,
    });

  } catch (error) {
    return res.status(500).json({
      error: true,
      message: "Internal server error",
      details: error.message,
    });
  }
});




// =====================
// ADD NOTE
// =====================
app.post("/add-note", authenticateToken, async (req, res) => {
  try {
    const { title, content, tags, isPinned } = req.body;
    const { user } = req.user;

    // Title validation
    if (!title) {
      return res.status(400).json({
        error: true,
        message: "Title is required",
      });
    }

    // Content validation
    if (!content) {
      return res.status(400).json({
        error: true,
        message: "Content is required",
      });
    }

    // Create note
    const note = new Note({
      title,
      content,
      tags: tags || [],
      isPinned: isPinned || false,
      userId: req.user.userId,
    });

    await note.save();

    return res.json({
      error: false,
      message: "Note added successfully",
      note,
    });

  } catch (error) {
    return res.status(500).json({
      error: true,
      message: "Internal server error",
    });
  }
});

// =====================
// EDIT NOTE
// =====================
app.put("/edit-note/:noteId", authenticateToken, async (req, res) => {
  try {
    const { noteId } = req.params;
    const { title, content, tags, isPinned } = req.body;

    // Check if at least one field is provided
    if (
      title === undefined &&
      content === undefined &&
      tags === undefined &&
      isPinned === undefined
    ) {
      return res.status(400).json({
        error: true,
        message: "No changes provided",
      });
    }

    // Find note that belongs to logged-in user
    const note = await Note.findOne({
      _id: noteId,
      userId: req.user.userId,
    });

    if (!note) {
      return res.status(404).json({
        error: true,
        message: "Note not found",
      });
    }

    // Update fields only if provided
    if (title !== undefined) note.title = title;
    if (content !== undefined) note.content = content;
    if (tags !== undefined) note.tags = tags;
    if (isPinned !== undefined) note.isPinned = isPinned;

    await note.save();

    return res.json({
      error: false,
      message: "Note updated successfully",
      note,
    });

  } catch (error) {
    return res.status(500).json({
      error: true,
      message: "Internal server error",
      details: error.message,
    });
  }
});


// =====================
// GET ALL NOTES
// =====================
app.get("/get-all-notes", authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;

    const notes = await Note.find({ userId }).sort({
      isPinned: -1,   // pinned notes first
      createdOn: -1   // newest notes first
    });

    return res.json({
      error: false,
      message: "All notes retrieved successfully",
      notes
    });

  } catch (error) {
    return res.status(500).json({
      error: true,
      message: "Internal server error",
      details: error.message
    });
  }
});


// =====================
// DELETE NOTE
// =====================
app.delete("/delete-note/:noteId", authenticateToken, async (req, res) => {
  try {
    const { noteId } = req.params;

    // Find and delete note only if it belongs to logged-in user
    const deletedNote = await Note.findOneAndDelete({
      _id: noteId,
      userId: req.user.userId,
    });

    if (!deletedNote) {
      return res.status(404).json({
        error: true,
        message: "Note not found",
      });
    }

    return res.json({
      error: false,
      message: "Note deleted successfully",
      note: deletedNote,
    });

  } catch (error) {
    return res.status(500).json({
      error: true,
      message: "Internal server error",
      details: error.message,
    });
  }
});

// =====================
// TOGGLE / UPDATE isPinned
// =====================
app.put("/update-note-pinned/:noteId", authenticateToken, async (req, res) => {
  try {
    const { noteId } = req.params;
    const { isPinned } = req.body;

    // validation
    if (isPinned === undefined) {
      return res.status(400).json({
        error: true,
        message: "isPinned value is required (true/false)",
      });
    }

    // update only pinned field for user's note
    const updatedNote = await Note.findOneAndUpdate(
      {
        _id: noteId,
        userId: req.user.userId,
      },
      {
        $set: { isPinned },
      },
      { new: true }
    );

    if (!updatedNote) {
      return res.status(404).json({
        error: true,
        message: "Note not found",
      });
    }

    return res.json({
      error: false,
      message: "Pin status updated successfully",
      note: updatedNote,
    });

  } catch (error) {
    return res.status(500).json({
      error: true,
      message: "Internal server error",
      details: error.message,
    });
  }
});



// =====================
// START SERVER
// =====================
const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
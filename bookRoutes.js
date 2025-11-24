import express from "express";
import multer from "multer";
import Book from "../models/Book.js";

const router = express.Router();

// ✅ Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // ensure "uploads" folder exists
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// ✅ GET all books
// ✅ GET all books with optional search
router.get("/", async (req, res) => {
  try {
    const { search } = req.query;

    let query = {};
    if (search) {
      query = {
        $or: [
          { title: { $regex: search, $options: "i" } },
          { author: { $regex: search, $options: "i" } },
        ],
      };
    }

    const books = await Book.find(query);
    res.json({ books });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch books" });
  }
});

// ✅ ADD book (with photo + description)
router.post("/", upload.single("photo"), async (req, res) => {
  try {
    const { title, author, category, price, stock, description } = req.body;

    const newBook = new Book({
      title,
      author,
      category,
      price,
      stock,
      description,
      photo: req.file
        ? `/uploads/${req.file.filename}`
        : "/uploads/default.png",
    });

    await newBook.save();
    res.json({ message: "Book added", book: newBook });
  } catch (err) {
    console.error("❌ Add error:", err);
    res.status(500).json({ error: "Failed to add book" });
  }
});

// ✅ UPDATE book
router.put("/:id", upload.single("photo"), async (req, res) => {
  try {
    const { title, author, category, price, stock, description } = req.body;

    const updatedData = {
      title,
      author,
      category,
      price,
      stock,
      description,
    };

    if (req.file) {
      updatedData.photo = `/uploads/${req.file.filename}`;
    }

    const book = await Book.findByIdAndUpdate(req.params.id, updatedData, {
      new: true,
    });

    res.json({ message: "Book updated", book });
  } catch (err) {
    console.error("❌ Update error:", err);
    res.status(500).json({ error: "Failed to update book" });
  }
});

// ✅ DELETE book
router.delete("/:id", async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: "Book deleted" });
  } catch (err) {
    console.error("❌ Delete error:", err);
    res.status(500).json({ error: "Failed to delete book" });
  }
});

export default router;

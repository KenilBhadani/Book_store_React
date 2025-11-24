import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

import Cart from "../models/Cart.js";
import Book from "../models/Book.js";

const router = express.Router();

// ✅ Add to cart
router.post("/", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id; // from JWT
    const { book_id, quantity } = req.body;

    // Check if book exists
    const book = await Book.findById(book_id);
    if (!book) return res.status(404).json({ message: "Book not found" });

    // Check if already in cart
    let cartItem = await Cart.findOne({ user: userId, book: book_id });
    if (cartItem) {
      cartItem.quantity += parseInt(quantity);
      await cartItem.save();
    } else {
      cartItem = new Cart({
        user: userId,
        book: book_id,
        quantity: parseInt(quantity),
      });
      await cartItem.save();
    }

    res.json({ message: "Book added to cart ✅" });
  } catch (err) {
    console.error("Cart error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Get cart items
router.get("/", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const cart = await Cart.find({ user: userId }).populate("book");
    res.json({ cart });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Remove item
router.delete("/:bookId", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const bookId = req.params.bookId;

    await Cart.findOneAndDelete({ user: userId, book: bookId });

    res.json({ message: "Item removed from cart" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;

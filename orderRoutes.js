// backend/routes/orderRoutes.js
import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import Book from "../models/Book.js";

const router = express.Router();

/**
 * POST /api/orders
 * Place a new order from user's cart
 */
router.post("/", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const { items } = req.body;

    if (!items || items.length === 0)
      return res.status(400).json({ message: "Cart is empty" });

    let totalAmount = 0;

    // Check stock and calculate total
    for (const item of items) {
      const book = await Book.findById(item.book);
      if (!book) return res.status(404).json({ message: "Book not found" });

      if (book.stock < item.quantity)
        return res
          .status(400)
          .json({ message: `Insufficient stock for ${book.title}` });

      totalAmount += book.price * item.quantity;

      // Reduce stock
      book.stock -= item.quantity;
      await book.save();
    }

    // Create order
    const order = new Order({
      user: userId,
      items,
      totalAmount,
    });
    await order.save();

    // Clear user's cart
    await Cart.deleteMany({ user: userId });

    res.status(201).json({ message: "Order placed successfully ✅", order });
  } catch (err) {
    console.error("Order failed:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/**
 * GET /api/orders
 * Fetch all orders (for admin)
 */
router.get("/", authMiddleware, async (req, res) => {
  try {
    // Fetch all orders, populate user and book info
    const orders = await Order.find()
      .populate("user", "name email")         // get user info
      .populate("items.book", "title price"); // get book info

    res.json({ orders });
  } catch (err) {
    console.error("Error fetching orders:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;

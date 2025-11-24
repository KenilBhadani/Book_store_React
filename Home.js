import { Link } from "react-router-dom";
import Header from "../../components/Header";   // adjust path if needed
import Footer from "../../components/Footer";   // adjust path if needed
import "./Home.css";

export default function Home() {
  return (
    <div>
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>📚 Discover Your Next Favorite Book</h1>
            <p>
              From timeless classics to the latest bestsellers — your perfect
              read is just a click away.
            </p>
            <div className="hero-buttons">
              <Link to="/register" className="btn primary">Browse Books</Link>
            </div>
          </div>
          <div className="hero-image">
            <img src="http://localhost:5000/uploads/1758804857115-book_68ad1124955020.05924856.jpeg" alt="Books" />
          </div>
        </div>
      </section>

      {/* Categories */}
 
      {/* Featured Books */}
      <section className="featured">
        <h2>🔥 Featured Books</h2>
        <div className="book-list">
          <div className="book-card">
            <img src="http://localhost:5000/uploads/1758805498488-o1.jpeg" alt="Book 1" />
            <h3>The Great Gatsby</h3>
            <p>₹299</p>
            <button className="btn primary">Add to Cart</button>
          </div>
          <div className="book-card">
            <img src="http://localhost:5000/uploads/1758805682280-book_68ad10b2c2bc22.54120955.jpeg" alt="Book 2" />
            <h3>Harry Potter</h3>
            <p>₹499</p>
            <button className="btn primary">Add to Cart</button>
          </div>
          <div className="book-card">
            <img src="http://localhost:5000/uploads/1758805916112-book_68ad117b6bfa39.44398136.jpeg" alt="Book 3" />
            <h3>Atomic Habits</h3>
            <p>₹399</p>
            <button className="btn primary">Add to Cart</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

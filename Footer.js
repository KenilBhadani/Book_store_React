import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>© {new Date().getFullYear()} BookStore. All rights reserved.</p>
        <p>
          Made with ❤️ by <strong>Group 104</strong>
        </p>
      </div>
    </footer>
  );
}

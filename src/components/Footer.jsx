import React from "react";

function Footer() {
  return (
    <footer
      style={{
        padding: "30px 20px",
        background: "linear-gradient(135deg, #f5f7fa, #c3cfe2)",
        color: "#333",
        fontFamily: "Poppins, sans-serif",
        borderTop: "1px solid #ddd",
      }}
    >
      
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          marginBottom: 20,
        }}
      >
        
        <div style={{ marginBottom: 16 }}>
          <h4 style={{ marginBottom: 8 }}>Quick Links</h4>
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li><a href="/" style={{ textDecoration: "none", color: "#333" }}>Home</a></li>
            <li><a href="/cart" style={{ textDecoration: "none", color: "#333" }}>Cart</a></li>
            <li><a href="/about" style={{ textDecoration: "none", color: "#333" }}>About</a></li>
            <li><a href="/contact" style={{ textDecoration: "none", color: "#333" }}>Contact</a></li>
          </ul>
        </div>

        
        <div style={{ marginBottom: 16 }}>
          <h4 style={{ marginBottom: 8 }}>Follow Us</h4>
          <div style={{ display: "flex", gap: 10 }}>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{ color: "#4267B2", fontSize: 20 }}>🔵</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={{ color: "#1DA1F2", fontSize: 20 }}>🐦</a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: "#C13584", fontSize: 20 }}>📸</a>
          </div>
        </div>

        
        <div style={{ marginBottom: 16 }}>
          <h4 style={{ marginBottom: 8 }}>Subscribe</h4>
          <div style={{ display: "flex", gap: 8 }}>
            <input
              type="email"
              placeholder="Your email"
              style={{
                padding: "6px 10px",
                borderRadius: 6,
                border: "1px solid #ccc",
                outline: "none",
              }}
            />
            <button
              style={{
                padding: "6px 12px",
                border: "none",
                borderRadius: 6,
                background: "#007bff",
                color: "#fff",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Subscribe
            </button>
          </div>
        </div>
      </div>

      
      <div style={{ borderTop: "1px solid #ddd", paddingTop: 16, textAlign: "center", fontSize: 14 }}>
        © {new Date().getFullYear()} MyShop. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;

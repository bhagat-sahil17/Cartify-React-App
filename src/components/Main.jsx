import React, { useEffect, useState, useRef } from "react";
import { useOutletContext } from "react-router-dom";
import { auth, db, ref, set, push } from "../firebase/firebase";

function Main() {
  const { searchQuery, cart, setCart, user } = useOutletContext();

  const [categories, setCategories] = useState([]);
  const [productsByCategory, setProductsByCategory] = useState({});
  const [searchResults, setSearchResults] = useState([]);
  const [loadingSearch, setLoadingSearch] = useState(false);
  const [showButtons, setShowButtons] = useState({});
  const scrollRefs = useRef({});

  useEffect(() => {
    fetch("https://dummyjson.com/products/category-list")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    if (!categories || categories.length === 0) return;
    categories.forEach((cat) => {
      if (productsByCategory[cat]) return;
      fetch(`https://dummyjson.com/products/category/${encodeURIComponent(cat)}`)
        .then((res) => res.json())
        .then((data) => setProductsByCategory((prev) => ({ ...prev, [cat]: data.products })))
        .catch((err) => console.error(err));
    });
  }, [categories]);

  useEffect(() => {
    if (!searchQuery || searchQuery.trim() === "") {
      setSearchResults([]);
      return;
    }

    setLoadingSearch(true);
    const t = setTimeout(() => {
      fetch(`https://dummyjson.com/products/search?q=${encodeURIComponent(searchQuery)}`)
        .then((res) => res.json())
        .then((data) => setSearchResults(data.products || []))
        .catch((err) => console.error(err))
        .finally(() => setLoadingSearch(false));
    }, 500);

    return () => clearTimeout(t);
  }, [searchQuery]);

  useEffect(() => {
    const checkOverflow = () => {
      const newShowButtons = {};
      Object.keys(scrollRefs.current).forEach((cat) => {
        const el = scrollRefs.current[cat];
        if (el) newShowButtons[cat] = el.scrollWidth > el.clientWidth;
      });
      setShowButtons(newShowButtons);
    };

    const observer = new ResizeObserver(checkOverflow);
    Object.values(scrollRefs.current).forEach((el) => el && observer.observe(el));
    checkOverflow();
    return () => observer.disconnect();
  }, [productsByCategory]);

  const handleAddToCart = async (product) => {
    if (!auth.currentUser) {
      alert("❗ You must log in to add products to your cart!");
      return;
    }

    const uid = auth.currentUser.uid;

    try {
      const productRef = push(ref(db, `users/${uid}/cart`));
      await set(productRef, {
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
        addedAt: new Date().toISOString(),
      });

      setCart((prev) => [...prev, product]);
      alert("✅ Product added to your cart!");
    } catch (err) {
      console.error("❌ Failed to add product:", err);
    }
  };

  const gradients = [
    "linear-gradient(135deg, #ff9a9e, #fad0c4)",
    "linear-gradient(135deg, #a1c4fd, #c2e9fb)",
    "linear-gradient(135deg, #fbc2eb, #a6c1ee)",
    "linear-gradient(135deg, #fdcbf1, #e6dee9)",
    "linear-gradient(135deg, #84fab0, #8fd3f4)",
    "linear-gradient(135deg, #ffecd2, #fcb69f)",
  ];

  const scrollRow = (cat, direction) => {
    const slider = scrollRefs.current[cat];
    if (!slider) return;
    const scrollAmount = 300;
    slider.scrollBy({ left: direction === "left" ? -scrollAmount : scrollAmount, behavior: "smooth" });
  };

  const ProductCard = ({ product }) => (
    <div
      style={{ width: 220, borderRadius: 15, background: "white", boxShadow: "0px 6px 15px rgba(0,0,0,0.12)", transition: "transform 0.25s ease, box-shadow 0.25s ease", cursor: "pointer", overflow: "hidden", position: "relative" }}
      onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.zIndex = 20; e.currentTarget.style.boxShadow = "0px 12px 30px rgba(0,0,0,0.2)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.zIndex = 1; e.currentTarget.style.boxShadow = "0px 6px 15px rgba(0,0,0,0.12)"; }}
    >
      <img src={product.thumbnail} alt={product.title} style={{ width: "100%", height: 140, objectFit: "cover", display: "block" }} />
      <div style={{ padding: 12 }}>
        <h4 style={{ fontSize: 15, margin: "6px 0", fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{product.title}</h4>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "6px 0" }}>
          <div style={{ color: "#e91e63", fontWeight: 700 }}>${product.price}</div>
          <div style={{ color: "#ff9800", fontWeight: 700 }}>⭐ {product.rating}</div>
        </div>
        <div style={{ color: "#555", fontSize: 13, marginBottom: 8 }}>{product.brand}</div>
        <button onClick={() => handleAddToCart(product)} style={{ marginTop: 6, padding: "8px 10px", width: "100%", border: "none", borderRadius: 8, background: "#007bff", color: "#fff", fontWeight: 600, cursor: "pointer" }}>🛒 Add to cart</button>
      </div>
    </div>
  );

  return (
    <div style={{ padding: "30px", fontFamily: "Poppins, sans-serif" }}>
      <style>{`
        ::-webkit-scrollbar { display: none; }
        * { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {searchQuery && searchQuery.trim() !== "" ? (
        <div style={{ marginBottom: 40 }}>
          <h2 style={{ marginBottom: 16 }}>🔎 Results for: <em>{searchQuery}</em></h2>
          {loadingSearch ? <div>⏳ Searching...</div> : searchResults.length === 0 ? <div>No results found.</div> :
            <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>{searchResults.map((p) => <ProductCard key={p.id} product={p} />)}</div>}
        </div>
      ) : (
        categories.map((cat, index) => (
          <div key={cat} style={{ marginBottom: 40, padding: 20, borderRadius: 16, background: gradients[index % gradients.length], position: "relative" }}>
            <h2 style={{ marginBottom: 16, fontSize: 28, textTransform: "capitalize" }}>{cat.replace("-", " ")}</h2>
            <div style={{ position: "relative" }}>
              {showButtons[cat] && <button onClick={() => scrollRow(cat, "left")} style={{ position: "absolute", left: 0, top: "50%", transform: "translateY(-50%)", zIndex: 9999, background: "rgba(0,0,0,0.6)", color: "#fff", border: "none", borderRadius: "50%", width: 40, height: 40, cursor: "pointer" }}>◀</button>}
              <div ref={(el) => (scrollRefs.current[cat] = el)} style={{ display: "flex", gap: 16, overflowX: "auto", paddingBottom: 10, paddingLeft: 50, paddingRight: 50, scrollBehavior: "smooth" }}>
                {productsByCategory[cat]?.map((p) => <div key={p.id} style={{ minWidth: 220, marginTop: 30, flex: "0 0 auto", borderRadius: 12, position: "relative" }}><ProductCard product={p} /></div>)}
              </div>
              {showButtons[cat] && <button onClick={() => scrollRow(cat, "right")} style={{ position: "absolute", right: 0, top: "50%", transform: "translateY(-50%)", zIndex: 9999, background: "rgba(0,0,0,0.6)", color: "#fff", border: "none", borderRadius: "50%", width: 40, height: 40, cursor: "pointer" }}>▶</button>}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Main;

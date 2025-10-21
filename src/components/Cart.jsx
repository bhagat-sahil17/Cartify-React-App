import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { db, ref, get, remove } from "../firebase/firebase";

function Cart() {
  const { cart, setCart, user } = useOutletContext();
  const [loading, setLoading] = useState(false);

  
  useEffect(() => {
    if (!user) {
      setCart([]); 
      return;
    }

    const fetchCart = async () => {
      setLoading(true);
      try {
        const cartRef = ref(db, `users/${user.uid}/cart`);
        const snapshot = await get(cartRef);
        if (snapshot.exists()) {
          const data = snapshot.val();
          
          const cartItems = Object.entries(data).map(([key, value]) => ({
            ...value,
            firebaseKey: key,
          }));
          setCart(cartItems);
        } else {
          setCart([]);
        }
      } catch (err) {
        console.error("Failed to fetch cart:", err);
        setCart([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, [user, setCart]);

  const handleRemove = async (firebaseKey) => {
    if (!user) return;

    try {
      const itemRef = ref(db, `users/${user.uid}/cart/${firebaseKey}`);
      await remove(itemRef);  

      
      setCart((prev) => prev.filter((p) => p.firebaseKey !== firebaseKey));
    } catch (err) {
      console.error("Failed to remove item:", err);
    }
  };

  
  if (!user)
    return (
      <div
        style={{
          padding: 40,
          fontFamily: "Poppins, sans-serif",
          textAlign: "center",
        }}
      >
        <h2>🛒 Your cart is empty</h2>
        <p>Please login to see your cart items.</p>
      </div>
    );

  
  if (loading) {
    return (
      <div
        style={{
          padding: 40,
          fontFamily: "Poppins, sans-serif",
          textAlign: "center",
        }}
      >
        ⏳ Loading your cart...
      </div>
    );
  }

  
  if (cart.length === 0) {
    return (
      <div
        style={{
          padding: 40,
          fontFamily: "Poppins, sans-serif",
          textAlign: "center",
        }}
      >
        <h2>🛒 Your cart is empty</h2>
        <p>Add some products to see them here.</p>
      </div>
    );
  }

  
  return (
    <div style={{ padding: 30, fontFamily: "Poppins, sans-serif" }}>
      <h2 style={{ marginBottom: 20 }}>🛒 Your Cart</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {cart.map((product) => (
          <div
            key={product.firebaseKey}
            style={{
              display: "flex",
              gap: 16,
              borderRadius: 12,
              background: "white",
              padding: 12,
              boxShadow: "0px 6px 15px rgba(0,0,0,0.12)",
              alignItems: "center",
            }}
          >
            <img
              src={product.thumbnail}
              alt={product.title}
              style={{
                width: 120,
                height: 120,
                objectFit: "cover",
                borderRadius: 8,
              }}
            />
            <div style={{ flex: 1 }}>
              <h4 style={{ margin: "4px 0", fontWeight: 600 }}>
                {product.title}
              </h4>
              <p style={{ margin: "2px 0" }}>
                Price: <strong>${product.price}</strong>
              </p>
              <p style={{ margin: "2px 0" }}>Category: {product.category}</p>
              <p style={{ margin: "2px 0" }}>Rating: {product.rating}</p>
              <p style={{ margin: "2px 0", fontSize: 12, color: "#777" }}>
                Added at: {new Date(product.addedAt).toLocaleString()}
              </p>
            </div>
            <button
              onClick={() => handleRemove(product.firebaseKey)}
              style={{
                padding: "8px 12px",
                border: "none",
                borderRadius: 8,
                background: "#ff4444",
                color: "#fff",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              ❌ Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Cart;

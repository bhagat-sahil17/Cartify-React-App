import { NavLink } from "react-router-dom";
import { auth, provider, signInWithPopup, signOut, db, ref, get, set } from "../firebase/firebase";

function Header({ searchQuery, setSearchQuery, user }) {
  const handleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const loggedInUser = result.user;

      const userRef = ref(db, `users/${loggedInUser.uid}`);
      const snapshot = await get(userRef);
      if (!snapshot.exists()) {
        await set(userRef, {
          name: loggedInUser.displayName,
          email: loggedInUser.email,
          uid: loggedInUser.uid,
          createdAt: new Date().toISOString(),
        });
        console.log("✅ User created in DB:", loggedInUser.uid);
      } else {
        console.log("ℹ User already exists:", loggedInUser.uid);
      }
    } catch (err) {
      console.error("❌ Login failed", err);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setCart([]);
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <header style={{ width: "180vh", padding: "12px 30px", background: "#fff", display: "flex", justifyContent: "space-evenly", alignItems: "center", boxShadow: "0 2px 5px rgba(0,0,0,0.1)", fontFamily: "Arial, sans-serif", margin: "10px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginLeft: "50px" }}>
        <span style={{ color: "#555" }}>🔍</span>
        <input
          type="text"
          placeholder="Search..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ width: "500px", padding: "6px 10px", border: "1px solid #ccc", borderRadius: "8px", outline: "none" }}
        />
      </div>

      <nav style={{ display: "flex", gap: "50px" }}>
        <NavLink to="/" style={({ isActive }) => ({ textDecoration: "none", color: isActive ? "#007bff" : "#333", fontWeight: "500", borderBottom: isActive ? "2px solid #007bff" : "none", paddingBottom: "2px" })}>Home</NavLink>
        <NavLink to="/cart" style={({ isActive }) => ({ textDecoration: "none", color: isActive ? "#007bff" : "#333", fontWeight: "500", borderBottom: isActive ? "2px solid #007bff" : "none", paddingBottom: "2px" })}>Cart</NavLink>
      </nav>

      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        {!user ? (
          <button onClick={handleLogin} style={{ padding: "6px 12px", border: "none", borderRadius: "6px", background: "#db4437", color: "#fff", fontWeight: "600", cursor: "pointer" }}>
            Login with Google
          </button>
        ) : (
          <>
            <span>Welcome {user.displayName}</span>
            <div style={{ width: "38px", height: "38px", borderRadius: "50%", background: "#f0f0f0", border: "2px solid #666", display: "flex", justifyContent: "center", alignItems: "center", fontSize: "20px", color: "#555" }}>👤</div>
            <button onClick={handleLogout} style={{ padding: "6px 12px", border: "none", borderRadius: "6px", background: "#ff4444", color: "#fff", fontWeight: "600", cursor: "pointer" }}>
              Logout
            </button>
          </>
        )}
      </div>
    </header>
  );
}

export default Header;

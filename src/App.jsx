import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, Outlet, useNavigate } from "react-router-dom";
import PostLists from "./PostLists";
import Post from "./Post";
import NewPost from "./NewPost";
import ProtectedRoute from "./ProtectedRoute";

// Các component con đơn giản [cite: 1066, 1074, 1083]
const Home = () => <div style={{ padding: 20 }}><h2>Home View</h2></div>;
const About = () => <div style={{ padding: 20 }}><h2>About View</h2></div>;
const Stats = () => <div style={{ padding: 20 }}><h2>Stats View</h2></div>;
const NoMatch = () => <div style={{ padding: 20 }}><h2>404: Page Not Found</h2></div>;

// Thêm component này bên ngoài App hoặc trong một file riêng Login.jsx
function Login({ onLogin }) {
  const [creds, setCreds] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(creds)
      });

      if (response.ok) {
        const result = await response.json();
        onLogin({ username: creds.username }); // Lưu user vào state của App
        navigate('/stats'); // Chuyển hướng sau khi đăng nhập thành công
      } else {
        setError("Invalid username or password!");
      }
    } catch (error) {
      setError("Login failed! Make sure Backend is running.");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h3>Login</h3>
      <span>Username:</span><br />
      <input type="text" onChange={(e) => setCreds({ ...creds, username: e.target.value })} /><br />
      <span>Password:</span><br />
      <input type="password" onChange={(e) => setCreds({ ...creds, password: e.target.value })} /><br /><br />
      <button onClick={handleLogin}>Login</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

function AppLayout({ user, setUser }) {
  const navigate = useNavigate();
  
  const logOut = () => {
    setUser(null);
    navigate("/"); // Về trang chủ khi logout [cite: 1258]
  };

  return (
    <>
      <nav style={{ margin: 10 }}>
        <Link to="/" style={{ padding: 5 }}>Home</Link>
        <Link to="/posts" style={{ padding: 5 }}>Posts</Link>
        <Link to="/about" style={{ padding: 5 }}>About</Link>
        <span> | </span>
        {/* Chỉ hiện Stats và New Post nếu đã đăng nhập [cite: 977, 978] */}
        {user && <Link to="/stats" style={{ padding: 5 }}>Stats</Link>}
        {user && <Link to="/newpost" style={{ padding: 5 }}>New Post</Link>}
        {!user && <Link to="/login" style={{ padding: 5 }}>Login</Link>}
        {user && <span onClick={logOut} style={{ padding: 5, cursor: 'pointer' }}>Logout</span>}
      </nav>

      <Routes>
        // Tìm đến phần Routes bên trong AppLayout và cập nhật dòng này:
        <Route path="/login" element={<Login onLogin={setUser} />} />
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        
        {/* Route lồng nhau cho phần Blog [cite: 986, 1166] */}
        <Route path="/posts" element={<div style={{padding: 20}}><h2>Blog</h2><Outlet /></div>}>
          <Route index element={<PostLists />} />
          <Route path=":slug" element={<Post />} />
        </Route>

        {/* Trang Login giả lập kết nối BE [cite: 990] */}
        <Route path="/login" element={
          <div style={{padding: 20}}>
            <h3>Login</h3>
            <button onClick={() => setUser({username: "admin"})}>Đăng nhập nhanh (Admin)</button>
          </div>
        } />

        {/* Các Route được bảo vệ [cite: 991, 993] */}
        <Route path="/stats" element={<ProtectedRoute user={user}><Stats /></ProtectedRoute>} />
        <Route path="/newpost" element={<ProtectedRoute user={user}><NewPost /></ProtectedRoute>} />
        
        <Route path="*" element={<NoMatch />} />
      </Routes>
    </>
  );
}

export default function App() {
  const [user, setUser] = useState(null); // State lưu trữ user đăng nhập [cite: 1256]

  return (
    <Router>
      <AppLayout user={user} setUser={setUser} />
    </Router>
  );
}
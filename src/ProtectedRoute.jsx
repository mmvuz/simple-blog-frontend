import { Navigate } from "react-router-dom";

// Component bọc ngoài để bảo vệ Route [cite: 948]
function ProtectedRoute({ user, children }) {
  if (!user) {
    // Nếu không có user, điều hướng về trang login [cite: 948, 950]
    return <Navigate to="/login" replace />;
  }
  // Nếu có user, hiển thị nội dung bên trong (children) [cite: 953]
  return children;
}

export default ProtectedRoute;
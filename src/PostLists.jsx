import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function PostLists() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Gọi API lấy danh sách bài viết [cite: 895]
        const response = await fetch("http://localhost:3000/api/posts");
        const result = await response.json();
        setData(result); // Lưu dữ liệu vào state [cite: 898]
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p>Loading posts...</p>;

  return (
    <ul>
      {data.map((post) => (
        <li key={post.slug}>
          {/* Link đến trang chi tiết bài viết dựa trên slug [cite: 912, 1189] */}
          <Link to={`/posts/${post.slug}`}>
            <h3>{post.title}</h3>
          </Link>
        </li>
      ))}
    </ul>
  );
}
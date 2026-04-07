import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

export default function Post() {
  const { slug } = useParams(); // Lấy slug từ URL [cite: 923, 1198]
  const [post, setPost] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch chi tiết bài viết theo slug từ Backend [cite: 929]
        const response = await fetch(`http://localhost:3000/api/post/${slug}`);
        const result = await response.json();
        setPost(result);
      } catch (error) {
        console.error("Error:", error);
      }
    };
    fetchData();
  }, [slug]);

  if (!post) return <p>Loading post details...</p>;

  return (
    <div style={{ padding: 20 }}>
      <h3>{post.title}</h3>
      <p>{post.description}</p>
    </div>
  );
}
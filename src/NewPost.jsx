import { useState } from "react";

export default function NewPost() {
  const [status, setStatus] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const postData = Object.fromEntries(formData.entries());

    try {
      // Gửi dữ liệu bài viết mới lên server [cite: 810]
      const response = await fetch("http://localhost:3000/api/post", {
        method: "POST",
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json' // Bắt buộc phải có header này [cite: 663, 810]
        },
        body: JSON.stringify(postData) // Chuyển object thành JSON string [cite: 665]
      });

      if (response.ok) {
        setStatus("Post created successfully!");
        e.target.reset(); // Xóa form sau khi thành công
      }
    } catch (error) {
      setStatus("Post creation failed!");
    }
  };

  return (
    <form onSubmit={onSubmit} style={{ padding: 20 }}>
      <h3>Add New Post</h3>
      <div>
        Slug: <br />
        <input name="slug" required /><br />
        Title: <br />
        <input name="title" required /><br />
        Description: <br />
        <textarea name="description" required /><br /><br />
        <button type="submit">Add New</button>
      </div>
      <p>{status}</p>
    </form>
  );
}
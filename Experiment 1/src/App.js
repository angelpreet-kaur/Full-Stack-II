import React, { useState } from "react";
import "./index.css";

function App() {

  const platforms = {
    Twitter: 280,
    Facebook: 63206,
    Instagram: 2200,
    LinkedIn: 3000
  };

  const [platform, setPlatform] = useState("Twitter");
  const [post, setPost] = useState("");

  const limit = platforms[platform];

  const remaining = limit - post.length;

  return (
    <div className="container">

      <h1>Social Media Post Composer</h1>

      <label>Select Platform</label>

      <select
        value={platform}
        onChange={(e) => {
          setPlatform(e.target.value);
          setPost("");
        }}
      >
        {Object.keys(platforms).map((item) => (
          <option key={item}>{item}</option>
        ))}
      </select>

      <textarea
        rows="8"
        placeholder="Write your post here..."
        value={post}
        onChange={(e) => setPost(e.target.value)}
      />

      <p>
        Characters:
        {post.length}/{limit}
      </p>

      {remaining < 0 ? (
        <p className="error">
          Character limit exceeded by {-remaining}
        </p>
      ) : (
        <p className="success">
          {remaining} characters remaining
        </p>
      )}

      <button disabled={remaining < 0 || post.length === 0}>
        Publish
      </button>

    </div>
  );
}

export default App;
import { useNavigate } from "react-router";
import "./Blogs.scss";
import { getAllPosts } from "./blogPosts";

function Blogs() {
  const navigate = useNavigate();
  const posts = getAllPosts();

  return (
    <div id="Blogs">
      <div className="blogs-container">
        <p className="blogs-title">The Blog</p>
        <div className="blogs-list">
          {posts.map((post) => (
            <button
              key={post.slug}
              className="blog-card"
              onClick={() => navigate(`/blogs/${post.slug}`)}
            >
              <span className="blog-card-title">{post.title}</span>
              <span className="blog-card-excerpt">{post.excerpt}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Blogs;

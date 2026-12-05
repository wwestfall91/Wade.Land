import { useNavigate, useParams } from "react-router";
import ReactMarkdown from "react-markdown";
import "./Blogs.scss";
import { getPostBySlug } from "./blogPosts";
import MailingListForm from "../../components/MailingListForm";

function BlogPost() {
  const navigate = useNavigate();
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPostBySlug(slug) : undefined;

  if (!post) {
    return (
      <div id="Blogs">
        <div className="blogs-container">
          <p className="blogs-title">Post not found</p>
          <button className="blog-back-button" onClick={() => navigate("/blogs")}>
            Back to the Blog
          </button>
        </div>
      </div>
    );
  }

  return (
    <div id="Blogs">
      <div className="blogs-container">
        <button className="blog-back-button" onClick={() => navigate("/blogs")}>
          Back to the Blog
        </button>
        <div className="blog-post">
          <ReactMarkdown>{post.body}</ReactMarkdown>
        </div>
        <MailingListForm />
      </div>
    </div>
  );
}

export default BlogPost;

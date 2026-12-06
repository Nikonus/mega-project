import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import parse from "html-react-parser";
import appwriteService from "../../appwrite/config";
import { Container, Button } from "../indecs";

export default function Post() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const { slug } = useParams();
  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);
  const isAuthor = Boolean(post && userData && post.userId === userData.$id);

  useEffect(() => {
    let mounted = true;
    appwriteService.getPost(slug).then((result) => {
      if (!mounted) return;
      if (result) setPost(result);
      else navigate("/", { replace: true });
    }).finally(() => {
      if (mounted) setLoading(false);
    });
    return () => { mounted = false; };
  }, [slug, navigate]);

  const deletePost = async () => {
    if (!post || !isAuthor || deleting) return;
    if (!window.confirm("Delete this post permanently?")) return;

    setDeleting(true);
    const deleted = await appwriteService.deletePost(post.$id);
    if (deleted) {
      if (post.featuredImage) await appwriteService.deleteFile(post.featuredImage);
      navigate("/", { replace: true });
    } else {
      setDeleting(false);
    }
  };

  if (loading) return <p className="py-16 text-center text-slate-500">Loading post…</p>;
  if (!post) return null;

  return (
    <article className="py-10">
      <Container>
        <div className="mx-auto max-w-4xl">
          {post.featuredImage && (
            <img
              src={appwriteService.getFilePreview(post.featuredImage)}
              alt={post.title}
              className="mb-8 max-h-[520px] w-full rounded-2xl object-cover"
            />
          )}
          <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{post.title}</h1>
            {isAuthor && (
              <div className="flex gap-2">
                <Link to={`/edit-post/${post.$id}`}>
                  <Button type="button">Edit</Button>
                </Link>
                <Button type="button" bgColor="bg-red-600" onClick={deletePost} disabled={deleting}>
                  {deleting ? "Deleting…" : "Delete"}
                </Button>
              </div>
            )}
          </div>
          <div className="prose max-w-none leading-7 text-slate-700">
            {parse(post.content || "")}
          </div>
        </div>
      </Container>
    </article>
  );
}

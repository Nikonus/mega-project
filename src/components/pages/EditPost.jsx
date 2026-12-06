import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Container, PostForm } from "../indecs";
import appwriteService from "../../appwrite/config";

export default function EditPost() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const { slug } = useParams();
  const navigate = useNavigate();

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

  if (loading) return <p className="py-16 text-center text-slate-500">Loading post…</p>;
  if (!post) return null;

  return (
    <section className="py-10">
      <Container>
        <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h1 className="mb-6 text-2xl font-bold text-slate-900">Edit post</h1>
          <PostForm post={post} />
        </div>
      </Container>
    </section>
  );
}

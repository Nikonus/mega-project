import { useEffect, useState } from "react";
import appwriteService from "../../appwrite/config";
import { Container, Postcard } from "../indecs";

export default function AllPost() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    appwriteService.getPosts().then((response) => {
      if (mounted) setPosts(response?.documents || []);
    }).finally(() => {
      if (mounted) setLoading(false);
    });
    return () => { mounted = false; };
  }, []);

  return (
    <section className="py-10">
      <Container>
        <h1 className="mb-7 text-3xl font-bold text-slate-900">All posts</h1>
        {loading ? <p className="py-10 text-center text-slate-500">Loading posts…</p> : (
          posts.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => <Postcard key={post.$id} {...post} />)}
            </div>
          ) : <p className="rounded-xl bg-white p-8 text-center text-slate-600">No posts found.</p>
        )}
      </Container>
    </section>
  );
}

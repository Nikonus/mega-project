import { useEffect, useState } from "react";
import appwriteService from "../../appwrite/config";
import { Container, Postcard } from "../indecs";

export default function Home() {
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
    <section className="py-12">
      <Container>
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">Your reading space</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Stories worth sharing.</h1>
          <p className="mt-3 max-w-2xl text-slate-600">Discover articles and ideas from the community.</p>
        </div>
        {loading ? (
          <p className="py-12 text-center text-slate-500">Loading posts…</p>
        ) : posts.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => <Postcard key={post.$id} {...post} />)}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <h2 className="text-xl font-semibold text-slate-900">No published posts yet</h2>
            <p className="mt-2 text-slate-600">Sign in and publish the first story.</p>
          </div>
        )}
      </Container>
    </section>
  );
}

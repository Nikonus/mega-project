import { Container, PostForm } from "../indecs";

export default function AddPost() {
  return (
    <section className="py-10">
      <Container>
        <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h1 className="mb-6 text-2xl font-bold text-slate-900">Create a post</h1>
          <PostForm />
        </div>
      </Container>
    </section>
  );
}

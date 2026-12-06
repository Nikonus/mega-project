import { Link } from "react-router-dom";
import appwriteService from "../appwrite/config";

export default function Postcard({ $id, title, featuredImage, content }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <Link to={`/post/${$id}`} className="block">
        {featuredImage ? (
          <img src={appwriteService.getFilePreview(featuredImage)} alt={title || "Post cover"} className="h-52 w-full object-cover" loading="lazy" />
        ) : (
          <div className="flex h-52 items-center justify-center bg-slate-100 text-slate-400">No cover image</div>
        )}
        <div className="p-5">
          <h2 className="line-clamp-2 text-lg font-semibold text-slate-900">{title}</h2>
          {content && <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">{content.replace(/<[^>]*>/g, " ").trim()}</p>}
          <span className="mt-4 inline-flex text-sm font-semibold text-blue-600">Read article →</span>
        </div>
      </Link>
    </article>
  );
}

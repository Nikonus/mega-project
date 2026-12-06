import { useCallback } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Button, Input, Select, RTE } from "../indecs";
import appwriteService from "../../appwrite/config";

export default function PostForm({ post }) {
  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);
  const {
    register,
    handleSubmit,
    control,
    setValue,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      title: post?.title || "",
      slug: post?.$id || "",
      content: post?.content || "",
      status: post?.status || "active",
    },
  });

  const slugTransform = useCallback((value) => (
    value
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 36)
  ), []);

  const submit = async (data) => {
    let uploadedFile = null;
    const imageFile = data.image?.[0];

    if (imageFile) {
      uploadedFile = await appwriteService.uploadFile(imageFile);
      if (!uploadedFile) throw new Error("Image upload failed. Please try again.");
    }

    const payload = {
      title: data.title.trim(),
      content: data.content,
      status: data.status,
      featuredImage: uploadedFile?.$id || post?.featuredImage,
      userId: post?.userId || userData?.$id,
    };

    let result;
    if (post) {
      result = await appwriteService.updatePost(post.$id, payload);
    } else {
      result = await appwriteService.createPost({
        ...payload,
        slug: data.slug,
      });
    }

    if (!result) {
      if (uploadedFile) await appwriteService.deleteFile(uploadedFile.$id);
      throw new Error("Post could not be saved. Check your Appwrite configuration and collection permissions.");
    }

    if (post && uploadedFile && post.featuredImage) {
      await appwriteService.deleteFile(post.featuredImage);
    }

    navigate(`/post/${result.$id}`);
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-6">
      <div className="grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(220px,1fr)]">
        <div className="space-y-4">
          <Input
            label="Title"
            placeholder="Give your post a clear title"
            {...register("title", { required: "Title is required" })}
          />
          {errors.title && <p className="text-sm text-red-600">{errors.title.message}</p>}
          <Input
            label="Post ID / slug"
            placeholder="your-post-title"
            {...register("slug", { required: "A post slug is required" })}
            onInput={(event) => setValue("slug", slugTransform(event.currentTarget.value), { shouldValidate: true })}
            disabled={Boolean(post)}
          />
          {errors.slug && <p className="text-sm text-red-600">{errors.slug.message}</p>}
          <RTE label="Content" name="content" control={control} defaultValue={getValues("content")} />
        </div>
        <aside className="space-y-4">
          <Input
            label="Featured image"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            {...register("image", {
              validate: (files) => !files?.[0] || files[0].size <= 5 * 1024 * 1024 || "Image must be 5 MB or smaller",
            })}
          />
          {errors.image && <p className="text-sm text-red-600">{errors.image.message}</p>}
          {post?.featuredImage && (
            <img
              src={appwriteService.getFilePreview(post.featuredImage)}
              alt={post.title}
              className="max-h-48 w-full rounded-xl object-cover"
            />
          )}
          <Select
            label="Status"
            options={["active", "inactive"]}
            {...register("status", { required: true })}
          />
        </aside>
      </div>
      <div className="flex justify-end">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving…" : post ? "Update post" : "Publish post"}
        </Button>
      </div>
    </form>
  );
}

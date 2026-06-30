import { Link, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { Icon } from "../components/ui/Icon";
import Loader from "../components/ui/Loader";
import BlogCard from "../components/blog/BlogCard";
import {
  useCreateComment,
  useGetBlogPost,
  useGetBlogPosts,
} from "../hooks/api/useGetBlog";
import { formatDate } from "../utils/format";
import type { BlogComment } from "../types/blog.type";

interface CommentForm {
  authorName: string;
  authorEmail: string;
  text: string;
}

const fallbackImg =
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=600&fit=crop";

const CommentItem = ({ comment }: { comment: BlogComment }) => (
  <li className="flex gap-x-3">
    <img
      src={`https://i.pravatar.cc/80?u=${comment.id}`}
      alt={comment.authorName}
      className="h-9 w-9 rounded-full"
    />
    <div className="flex-1">
      <div className="flex items-center gap-x-2 text-sm">
        <span className="font-semibold text-gray-900">{comment.authorName}</span>
        <span className="text-xs text-gray-400">
          {formatDate(comment.createdAt)}
        </span>
      </div>
      <p className="mt-1 text-sm leading-relaxed text-gray-600">{comment.text}</p>
      <button className="mt-1.5 text-xs font-medium text-blue-600 hover:underline">
        Javob berish
      </button>
      {comment.replies?.length > 0 && (
        <ul className="mt-4 space-y-4 border-l border-gray-100 pl-4">
          {comment.replies.map((reply) => (
            <CommentItem key={reply.id} comment={reply} />
          ))}
        </ul>
      )}
    </div>
  </li>
);

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const { post, isLoading, isError } = useGetBlogPost(slug);
  const { posts } = useGetBlogPosts();
  const createComment = useCreateComment(slug ?? "");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CommentForm>();

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-blue-600">
        <Loader size="lg" />
      </div>
    );
  }

  if (isError || !post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Maqola topilmadi</h1>
        <Link
          to="/blog"
          className="mt-4 inline-block text-sm font-medium text-blue-600 hover:underline"
        >
          ← Blogga qaytish
        </Link>
      </div>
    );
  }

  const paragraphs = post.content
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const onSubmit = (data: CommentForm) => {
    createComment.mutate(data, {
      onSuccess: () => {
        toast.success("Izohingiz yuborildi va moderatsiyadan keyin chop etiladi.");
        reset();
      },
      onError: () => toast.error("Izoh yuborishda xatolik yuz berdi."),
    });
  };

  const copyLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    toast.success("Havola nusxalandi");
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_280px]">
          <article>
            <nav className="flex items-center gap-x-2 text-sm">
              <Link to="/" className="text-gray-500 hover:text-gray-700">
                Bosh sahifa
              </Link>
              <span className="text-gray-300">›</span>
              <Link to="/blog" className="text-gray-500 hover:text-gray-700">
                Blog
              </Link>
              <span className="text-gray-300">›</span>
              <span className="font-medium text-gray-900">
                {post.category?.name ?? "Maqola"}
              </span>
            </nav>

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
              {post.category && (
                <span className="rounded-full bg-blue-50 px-2.5 py-1 font-medium text-blue-600">
                  {post.category.name}
                </span>
              )}
              <span className="text-gray-400">{formatDate(post.publishedAt)}</span>
              <span className="flex items-center gap-x-1 text-gray-400">
                <Icon.clock /> {post.readMinutes} daqiqalik o'qish
              </span>
              <span className="flex items-center gap-x-1 text-gray-400">
                <Icon.eyeSimple /> {post.viewsCount} ko'rildi
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
              {post.title}
            </h1>

            <div className="mt-6 flex items-center justify-between border-b border-gray-100 pb-6">
              <div className="flex items-center gap-x-3">
                <img
                  src={
                    post.author.avatarUrl ||
                    `https://i.pravatar.cc/80?u=${post.id}`
                  }
                  alt={post.author.firstName}
                  className="h-11 w-11 rounded-full"
                />
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    {post.author.firstName} {post.author.lastName}
                  </p>
                  <p className="text-xs text-gray-500">Muallif</p>
                </div>
              </div>
              <div className="flex items-center gap-x-2 text-gray-400">
                <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 hover:text-gray-700">
                  <Icon.bookmark />
                </button>
                <button
                  onClick={copyLink}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 hover:text-gray-700"
                >
                  <Icon.share />
                </button>
              </div>
            </div>

            <img
              src={post.imageUrl || fallbackImg}
              alt={post.title}
              className="mt-8 h-auto w-full rounded-2xl object-cover"
            />

            <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-gray-700">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-3 rounded-xl bg-gray-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-sm font-medium text-gray-700">
                Maqolani ulashish:
              </span>
              <div className="flex items-center gap-x-2">
                <button
                  onClick={copyLink}
                  className="flex items-center gap-x-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50"
                >
                  <Icon.copy /> Havolani nusxalash
                </button>
              </div>
            </div>

            <section className="mt-12">
              <h2 className="text-xl font-bold text-gray-900">
                Izohlar ({post.comments.length})
              </h2>

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="mt-6 rounded-2xl border border-gray-100 bg-gray-50 p-5"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <input
                      type="text"
                      placeholder="Ismingiz"
                      {...register("authorName", {
                        required: true,
                        minLength: 2,
                      })}
                      className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                    {errors.authorName && (
                      <span className="mt-1 block text-xs text-red-500">
                        Ismni kiriting (kamida 2 harf)
                      </span>
                    )}
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Email"
                      {...register("authorEmail", {
                        required: true,
                        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      })}
                      className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                    {errors.authorEmail && (
                      <span className="mt-1 block text-xs text-red-500">
                        To'g'ri email kiriting
                      </span>
                    )}
                  </div>
                </div>
                <textarea
                  rows={4}
                  placeholder="Izohingizni yozing..."
                  {...register("text", { required: true, minLength: 3 })}
                  className="mt-4 w-full resize-none rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
                {errors.text && (
                  <span className="mt-1 block text-xs text-red-500">
                    Izoh matnini kiriting
                  </span>
                )}
                <div className="mt-4 flex justify-end">
                  <button
                    type="submit"
                    disabled={createComment.isPending}
                    className="inline-flex items-center gap-x-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-60"
                  >
                    {createComment.isPending && <Loader size="sm" />}
                    Izoh qoldirish
                  </button>
                </div>
              </form>

              {post.comments.length > 0 && (
                <ul className="mt-8 space-y-6">
                  {post.comments.map((comment) => (
                    <CommentItem key={comment.id} comment={comment} />
                  ))}
                </ul>
              )}
            </section>
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                Maqola haqida
              </h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-gray-500">Kategoriya</dt>
                  <dd className="font-medium text-gray-900">
                    {post.category?.name ?? "—"}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-gray-500">O'qish vaqti</dt>
                  <dd className="font-medium text-gray-900">
                    {post.readMinutes} daqiqa
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-gray-500">Ko'rishlar</dt>
                  <dd className="font-medium text-gray-900">{post.viewsCount}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-gray-500">Sana</dt>
                  <dd className="font-medium text-gray-900">
                    {formatDate(post.publishedAt)}
                  </dd>
                </div>
              </dl>
              <button
                onClick={copyLink}
                className="mt-5 flex w-full items-center justify-center gap-x-2 rounded-lg border border-gray-200 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
              >
                <Icon.share /> Ulashish
              </button>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-16 border-t border-gray-100 pt-12">
            <h2 className="text-2xl font-bold text-gray-900">
              O'xshash maqolalar
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <BlogCard key={p.id} post={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default BlogPost;

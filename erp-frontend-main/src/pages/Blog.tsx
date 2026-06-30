import { useState } from "react";
import PageHero from "../components/ui/PageHero";
import BlogCard from "../components/blog/BlogCard";
import Loader from "../components/ui/Loader";
import { Icon } from "../components/ui/Icon";
import {
  useGetBlogCategories,
  useGetBlogPosts,
} from "../hooks/api/useGetBlog";

const Blog = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const { categories } = useGetBlogCategories();
  const { posts, isLoading, isError } = useGetBlogPosts({
    category: activeCategory ?? undefined,
    search: search.trim() || undefined,
  });

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <PageHero
        breadcrumb="Blog"
        title="Blog va maqolalar"
        subtitle="Dasturlash, dizayn va karyera bo'yicha foydali maqolalar, maslahatlar va yo'l xaritalari."
      />

      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <label className="relative block w-full lg:max-w-md">
              <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                <Icon.search />
              </span>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Maqola qidirish..."
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-11 pr-4 text-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            </label>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setActiveCategory(null)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  activeCategory === null
                    ? "bg-blue-600 text-white"
                    : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
                }`}
              >
                Barchasi
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.slug)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    activeCategory === cat.slug
                      ? "bg-blue-600 text-white"
                      : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {cat.name} ({cat._count.posts})
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10">
            {isLoading ? (
              <div className="flex h-64 items-center justify-center text-blue-600">
                <Loader size="lg" />
              </div>
            ) : isError ? (
              <div className="rounded-2xl border border-red-100 bg-red-50 p-10 text-center text-sm text-red-600">
                Maqolalarni yuklashda xatolik yuz berdi.
              </div>
            ) : posts.length === 0 ? (
              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-12 text-center text-sm text-gray-500">
                Maqola topilmadi.
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {posts.map((post) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogs } from "@/data/portfolio";
import { withBasePath } from "@/lib/site-path";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ id: [] }, ...blogs.map((blog) => ({ id: [String(blog.id)] }))];
}

const publishDate = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export default async function BlogsPage({ params }: { params: Promise<{ id?: string[] }> }) {
  const { id } = await params;

  if (!id?.length) {
    return (
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-10">
        <h1 className="text-2xl font-semibold mb-6">My Blog</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <div key={blog.id} className="flex flex-col space-y-2">
              {blog.image && (
                <Link href={`/blogs/${blog.id}/`}>
                  <Image
                    src={withBasePath(blog.image)}
                    alt={blog.title}
                    width={600}
                    height={300}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </Link>
              )}
              <div className="flex items-center gap-3 text-xs text-gray-500 uppercase font-medium">
                {blog.category && (
                  <span className="bg-gray-100 px-2 py-0.5 rounded text-gray-800">
                    {blog.category}
                  </span>
                )}
                <time dateTime={blog.date_created}>{publishDate.format(new Date(blog.date_created))}</time>
              </div>
              <Link href={`/blogs/${blog.id}/`}>
                <h2 className="text-lg font-bold leading-snug hover:underline">{blog.title}</h2>
              </Link>
            </div>
          ))}
          {blogs.length === 0 && <p className="col-span-full text-left text-gray-500">No blogs yet.</p>}
        </div>
      </section>
    );
  }

  const blog = blogs.find((entry) => String(entry.id) === id.join("/"));
  if (!blog) notFound();

  return (
    <article className="max-w-4xl mx-auto px-6 md:px-12 py-10">
      <header className="flex items-start justify-between mb-6">
        <h1 className="text-4xl font-bold">{blog.title}</h1>
        <time className="text-gray-500 text-sm" dateTime={blog.date_created}>
          {publishDate.format(new Date(blog.date_created))}
        </time>
      </header>
      {blog.image && (
        <Image
          src={withBasePath(blog.image)}
          alt={blog.title}
          width={1000}
          height={400}
          className="w-full h-72 object-cover rounded-xl mb-6 shadow"
        />
      )}
      <p className="whitespace-pre-wrap mb-10">{blog.content}</p>
      <div className="flex justify-end">
        <Link href="/blogs/" className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300">
          ← Back to Blogs
        </Link>
      </div>
    </article>
  );
}

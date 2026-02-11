// src/app/page.tsx
import { prisma } from "@/lib/prisma";
import Link from "next/link";

interface Post {
  id: number;
  title: string;
  content: string;
  createdAt: Date;
}
export default async function PostsShow() {
  // جلب كل البوستات من قاعدة البيانات مع ترتيبها تنازليًا حسب الإنشاء
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* العنوان الرئيسي */}
      <h1 className="text-3xl font-bold mb-6 text-center">All Posts</h1>

      {/* رابط إنشاء بوست جديد */}
      <div className="mb-6 text-center">
        <Link
          href="/create-post"
          className="inline-block bg-blue-500 text-white px-5 py-2 rounded hover:bg-blue-600 transition"
        >
          Create New Post
        </Link>
      </div>

      {/* قائمة البوستات */}
      <ul className="space-y-4">
        {posts.map((post:Post) => (
          <li
            key={post.id}
            className="p-5 border rounded-lg shadow-sm hover:shadow-md transition bg-white"
          >
            <h2 className="font-semibold text-xl mb-2">{post.title}</h2>
            <p className="text-gray-700 mb-3">{post.content}</p>
            <small className="text-gray-400">
              Created at: {new Date(post.createdAt).toLocaleString()}
            </small>
          </li>
        ))}
      </ul>

      {/* حالة عدم وجود بوستات */}
      {posts.length === 0 && (
        <p className="text-center text-gray-500 mt-6">
          No posts found. Create your first post!
        </p>
      )}
    </div>
  );
}

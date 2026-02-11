// components/PostCard.tsx
import { Post } from "@/types/post"

export default function PostCard({ post }: { post: Post }) {
  return (
    <div className="border border-gray-200 rounded-xl p-6 bg-white hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col h-full">
      <div className="flex-grow">
        <h2 className="text-xl font-bold mb-3 text-gray-800 line-clamp-2 hover:text-blue-600 transition-colors">
          {post.title}
        </h2>
        <p className="text-gray-600 leading-relaxed line-clamp-4">
          {post.body}
        </p>
      </div>
      
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
        {/* <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
          User {post.userId}
        </span> */}
        <span className="text-xs text-gray-400">
          Post #{post.id}
        </span>
      </div>
    </div>
  )
}
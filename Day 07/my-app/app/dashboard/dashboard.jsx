import { getPost } from "@/lib/posts";
export default async function Dashboard () {
    const posts = await getPost();
    return (
        <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto mb-8">
        <h1 className="text-3xl font-bold text-gray-800">📊 Dashboard</h1>
        <p className="text-gray-500 mt-1">Real-time blog analytics overview</p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-5 rounded-xl shadow-sm border">
          <p className="text-gray-500 text-sm">Total Posts</p>
          <h2 className="text-2xl font-bold text-blue-600">{posts.length}</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border">
          <p className="text-gray-500 text-sm">Active Users</p>
          <h2 className="text-2xl font-bold text-green-600">1,245</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border">
          <p className="text-gray-500 text-sm">Comments</p>
          <h2 className="text-2xl font-bold text-purple-600">3,890</h2>
        </div>
      </div>

      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-sm border p-5">
        <h2 className="text-xl font-semibold mb-4">📝 Recent Posts</h2>

        <div className="space-y-3">
          {posts.slice(0, 6).map((post) => (
            <div
              key={post.id}
              className="flex items-start justify-between p-3 rounded-lg hover:bg-gray-50 border"
            >
              <div>
                <h3 className="font-medium text-gray-800 line-clamp-1">
                  {post.title}
                </h3>
                <p className="text-sm text-gray-500">Post ID: {post.id}</p>
              </div>

              <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
                Published
              </span>
            </div>
          ))}
        </div>
      </div>
    </main>
    )
}
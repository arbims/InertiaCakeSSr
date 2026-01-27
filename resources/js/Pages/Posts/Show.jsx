export default function Show({ post }) {
    return (
        <div>
            <h1 className="text-3xl font-bold mb-6 text-gray-800">Post Details</h1>
            
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                {/* Image avec fallback stable (Picsum) */}
                <img
                    src={post.img ? post.img : `https://picsum.photos/seed/${post.id}/800/400`}
                    alt={post.title}
                    className="h-64 w-full object-cover"
                />
                
                <div className="p-5">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">{post.title}</h2>
                    
                    <p className="text-gray-700 whitespace-pre-line">
                        {post.body || "No description available..."}
                    </p>
                </div>
            </div>
        </div>
    );
}
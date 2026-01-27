import { Link } from "@inertiajs/react";
import Pagination from "../../Components/Pagination";

export default function Index({ posts }) {
    return (
        <div className="py-8">
            <h1 className="text-3xl font-bold mb-6 text-gray-800">Posts List</h1>
            
            {/* Grid : 1 col sur mobile, 2 sur tablette, 3 sur desktop */}
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.data.map(post => (
                    <li key={post.id} className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
                        {/* Image avec fallback stable (Picsum) */}
                        <img
                            src={post.img ? post.img : `https://picsum.photos/seed/${post.id}/400/250`}
                            alt={post.title}
                            className="w-full h-48 object-cover"
                        />
                        
                        <div className="p-5 flex flex-col flex-grow">
                            <h2 className="text-xl font-bold text-gray-900 mb-2">{post.title}</h2>
                            
                            {/* On limite le texte à 3 lignes pour garder des cartes égales */}
                            <p className="text-gray-600 mb-4 line-clamp-3 flex-grow">
                                {post.body || "No description available..."}
                            </p>
                            
                            <div className="mt-auto">
                                <Link 
                                    href={`/posts/${post.id}`} 
                                    className="inline-block w-full text-center bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
                                >
                                    Read More
                                </Link>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
            <Pagination paging={posts.paging} url="/posts?page" />
        </div>
    );
}
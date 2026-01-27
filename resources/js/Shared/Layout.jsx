import { Head, Link, usePage } from "@inertiajs/react";
import { use } from "react";
import FlashMessages from "../Components/FlashMessage";

function Navbar() {
    return (
        <header className="bg-gray-900 text-white shadow-lg">
            <nav className="container mx-auto px-6 py-4">
                {/* On utilise justify-between pour laisser de la place à un futur logo à gauche */}
                <ul className="flex items-center justify-center space-x-8">
                    <li>
                        <Link href="/" className="hover:text-indigo-400 transition-colors duration-200 font-medium">Home</Link>
                    </li>
                    <li>
                        <Link href="/posts" className="hover:text-indigo-400 transition-colors duration-200 font-medium">Posts</Link>
                    </li>
                    <li>
                        <Link href="/about" className="hover:text-indigo-400 transition-colors duration-200 font-medium">About</Link>
                    </li>
                    <li>
                        <Link href="/contact" className="hover:text-indigo-400 transition-colors duration-200 font-medium">Contact</Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
}

export default function Layout({ children }) {
    const page = usePage();
    const props = page.props;

    return (
        /* flex-col + min-h-screen : la formule magique pour le sticky footer */
        <div className="flex flex-col min-h-screen bg-gray-50">
            <Head>
                <title>My Application</title>
            </Head>

            <Navbar />

            {/* flex-grow : permet à cette div de pousser le footer vers le bas */}
            <main className="flex-grow container mx-auto p-6">
                <FlashMessages flash={props.flash}/>
                {children}
            </main>

            <footer className="bg-gray-800 p-6 text-white text-center">
                <p>&copy; 2024 My Application</p>
            </footer>
        </div>
    );
}
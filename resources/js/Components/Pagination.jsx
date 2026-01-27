import { Link } from '@inertiajs/react';

export default function Pagination({ paging, url, search = '' }) {
    // Helper pour générer le tableau de pages (équivalent au v-for="i in pageCount")
    const pages = Array.from({ length: paging.pageCount }, (_, i) => i + 1);

    // Classe de base pour éviter la répétition
    const baseClass = "mb-1 mr-1 px-4 py-3 focus:text-indigo-500 text-sm leading-4 border focus:border-indigo-500 rounded transition-colors";
    const activeOrDisabledClass = "text-gray-400 pointer-events-none bg-gray-50";
    const enabledClass = "hover:bg-white text-gray-700";

    return (
        <div className="mt-6 flex flex-wrap">
            {/* Bouton Précédent */}
            <Link
                preserveScroll
                href={`${url}=${paging.currentPage - 1}${search}`}
                className={`${baseClass} px-1 ${!paging.hasPrevPage ? activeOrDisabledClass : enabledClass}`}
                dangerouslySetInnerHTML={{ __html: '&laquo; Prev' }}
            />

            {/* Boucle des pages */}
            {pages.map((i) => (
                <Link
                    preserveScroll
                    key={i}
                    href={`${url}=${i}${search}`}
                    className={`${baseClass} ${paging.currentPage === i ? activeOrDisabledClass : enabledClass}`}
                >
                    {i}
                </Link>
            ))}

            {/* Bouton Suivant */}
            <Link
                preserveScroll
                href={`${url}=${paging.currentPage + 1}${search}`}
                className={`${baseClass} px-1 ${!paging.hasNextPage ? activeOrDisabledClass : enabledClass}`}
                dangerouslySetInnerHTML={{ __html: 'Next &raquo;' }}
            />
        </div>
    );
}
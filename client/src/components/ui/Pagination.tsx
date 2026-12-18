import { Link, useSearchParams } from "react-router";
import type { ReactNode } from "react";

interface PaginationProps {
    page: number;
    totalPages: number;
}

const getPageNumbers = (page: number, totalPages: number): (number | "...")[] => {
    if (totalPages <= 7) {
        return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    if (page <= 4) {
        return [1, 2, 3, 4, 5, "...", totalPages];
    }
    if (page >= totalPages - 3) {
        return [1, "...", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    }
    return [1, "...", page - 1, page, page + 1, "...", totalPages];
};

const base = "px-1 py-1 hover:text-blue-600 hover:underline";

const PageLink = ({ to, disabled, children }: { to: string; disabled: boolean; children: ReactNode }) =>
    disabled ? (
        <span className={`${base} text-gray-700 opacity-40 cursor-not-allowed`}>{children}</span>
    ) : (
        <Link to={to} className={`${base} text-gray-700`}>{children}</Link>
    );

const Pagination = ({ page, totalPages }: PaginationProps) => {
    const [searchParams] = useSearchParams();
    const pages = getPageNumbers(page, totalPages);

    // κρατάει τις υπόλοιπες παραμέτρους (π.χ. sortBy) και αλλάζει μόνο το page
    const pageUrl = (p: number) => {
        const params = new URLSearchParams(searchParams);
        params.set("page", String(p));
        return `?${params.toString()}`;
    };

    return (
        <div className="flex justify-center items-center gap-1">
            <PageLink to={pageUrl(page - 1)} disabled={page === 1}>‹</PageLink>

            {pages.map((p, i) =>
                p === "..." ? (
                    <span key={`dots-${i}`} className="px-1 text-gray-500">…</span>
                ) : (
                    <Link
                        key={p}
                        to={pageUrl(p)}
                        className={`${base} ${p === page ? "text-blue-600 underline" : "text-gray-700"}`}
                        aria-current={p === page ? "page" : undefined}
                    >
                        {p}
                    </Link>
                )
            )}

            <PageLink to={pageUrl(page + 1)} disabled={page === totalPages}>›</PageLink>
        </div>
    );
};

export default Pagination;
import styles from "./pagination.module.css";

type PaginationProps = {
total: number;
page: number; // 1-based
pageSize: number;
onChange: (page: number) => void;
siblingCount?: number; // default 1
};

const DOTS = "dots" as const;

function range(start: number, end: number) {
const arr: number[] = [];
for (let i = start; i <= end; i++) arr.push(i);
return arr;
}

function buildPages(totalPages: number, current: number, siblingCount: number) {
if (totalPages <= 7) return range(1, totalPages);

const left = Math.max(current - siblingCount, 1);
const right = Math.min(current + siblingCount, totalPages);

const showLeftDots = left > 2;
const showRightDots = right < totalPages - 1;

if (!showLeftDots && showRightDots) {
// 1 2 3 4 ... last
const leftRange = range(1, 4);
return [...leftRange, DOTS, totalPages] as const;
}

if (showLeftDots && !showRightDots) {
// 1 ... last-3 last-2 last-1 last
const rightRange = range(totalPages - 3, totalPages);
return [1, DOTS, ...rightRange] as const;
}

// 1 ... middle ... last
const middle = range(left, right);
return [1, DOTS, ...middle, DOTS, totalPages] as const;
}

export default function Pagination({
total,
page,
pageSize,
onChange,
siblingCount = 1,
}: PaginationProps) {
const totalPages = Math.max(1, Math.ceil(total / pageSize));
if (totalPages <= 1) return null;

const pages = buildPages(totalPages, page, siblingCount);

const canPrev = page > 1;
const canNext = page < totalPages;

const go = (p: number) => onChange(Math.min(Math.max(1, p), totalPages));

return (
<div className={styles.pagination}>
{/* Prev */}
<button
className={styles.iconBtn}
onClick={() => go(page - 1)}
disabled={!canPrev}
aria-label="Previous page"
>
‹
</button>

{/* Page buttons */}
{pages.map((p, idx) =>
p === DOTS ? (
<span key={`dots-${idx}`} className={styles.dots}>
…
</span>
) : (
<button
key={p}
className={`${styles.pageBtn} ${p === page ? styles.active : ""}`}
onClick={() => go(p as number)}
aria-current={p === page ? "page" : undefined}
>
{p}
</button>
),
)}

{/* Next */}
<button
className={styles.iconBtn}
onClick={() => go(page + 1)}
disabled={!canNext}
aria-label="Next page"
>
›
</button>

{/* Last (»») */}
<button
className={styles.iconBtn}
onClick={() => go(totalPages)}
disabled={!canNext}
aria-label="Last page"
>
»»
</button>
</div>
);
}

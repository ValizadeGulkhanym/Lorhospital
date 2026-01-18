import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./comments.module.css";
import { scrollByCard } from "../../../utils/slider";

type IData = {
id: number;
name: string;
text: string;
stars: number;
avatar: string;
};

type Props = {
title?: string;
};

export default function Comments({ title = "Pasiyent məmnunluğu" }: Props) {
const trackRef = useRef<HTMLDivElement | null>(null);
const [data, setData] = useState<IData[]>([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

const stars = useMemo(() => Array.from({ length: 5 }, (_, i) => i + 1), []);
useEffect(() => {
fetch("/comments.json")
.then((res) => {
if (!res.ok) {
throw new Error("Məlumat yüklənmədi");
}
return res.json();
})
.then((data) => {
setData(data);
})
.catch((err) => {
setError(err.message);
})
.finally(() => {
setLoading(false);
});
}, []);

if (loading) return <p>Yüklənir...</p>;
if (error) return <p>Xəta: {error}</p>;
return (
<section className={styles.section}>
<div className={styles.header}>
<h2 className={styles.title}>{title}</h2>

<div className={styles.controls}>
<button
className={styles.navBtn}
onClick={() =>
scrollByCard(trackRef, "left", {
cardClass: styles.slide,
gap: 24,
})
}
aria-label="Previous"
>
‹
</button>
<button
className={styles.navBtn}
onClick={() =>
scrollByCard(trackRef, "right", {
cardClass: styles.slide,
gap: 24,
})
}
aria-label="Next"
>
›
</button>
</div>
</div>

<div ref={trackRef} className={styles.track}>
{data.map((t) => (
<article key={t.id} className={styles.card}>
<div className={styles.topRow}>
<div className={styles.user}>
<img className={styles.avatar} src={t.avatar} alt={t.name} />
<div className={styles.name}>{t.name}</div>
<div className={styles.stars}>
{stars.map((s) => (
<span key={s} className={s <= t.stars ? styles.starOn : styles.starOff}>
★
</span>
))}
</div>
</div>

<div className={styles.quote}>❝</div>
</div>

<p className={styles.text}>{t.text}</p>
</article>
))}
</div>
</section>
);
}

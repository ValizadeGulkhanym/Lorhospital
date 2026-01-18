import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import styles from "./profile.module.css";
import type { Doctor } from "../../Home/Doctors";
import Expirience from "../../../assets/Group31.svg";
import User from "../../../assets/Group32.svg";
import Star from "../../../assets/Star.svg";
type Article = { id: number; title: string; date?: string };
type Review = { id: number; name: string; text: string; stars?: number };

type DoctorDetails = Doctor & {
experienceYears?: number;
patientCount?: number;
reviewsCount?: number;
position?: string;
center?: string;
education?: string[];
directions?: string[];
articles?: Article[];
reviews?: Review[];
};

const DoctorProfile = () => {
const { id } = useParams<{ id: string }>();
const navigate = useNavigate();

const doctorId = Number(id);

const [tab, setTab] = useState<"info" | "articles" | "reviews">("info");
type Status = "loading" | "error" | "success";
const [status, setStatus] = useState<Status>("loading");
const [error, setError] = useState<string | null>(null);
const [doctor, setDoctor] = useState<DoctorDetails | null>(null);

useEffect(() => {
let alive = true;

(async () => {
try {
const res = await fetch("/doctors.json");
if (!res.ok) throw new Error("Məlumat yüklənmədi");
const data: DoctorDetails[] = await res.json();

const found = data.find((d) => Number(d.id) === doctorId) ?? null;
if (!alive) return;

if (!found) {
setError("Həkim tapılmadı");
setStatus("error");
return;
}

setDoctor(found);
setStatus("success");
} catch (e: unknown) {
if (!alive) return;
setError(e instanceof Error ? e.message : "Xəta baş verdi");
setStatus("error");
}
})();

return () => {
alive = false;
};
}, [doctorId]);

const title = useMemo(() => doctor?.name ?? "", [doctor]);

if (status === "loading") return <p className={styles.state}>Yüklənir...</p>;
if (status === "error") return <p className={styles.state}>Xəta: {error}</p>;
if (!doctor) return <p className={styles.state}>Həkim tapılmadı</p>;

return (
<section className={styles.wrapper}>
<div className={styles.header}>
<button className={styles.back} onClick={() => navigate(-1)}>
‹
</button>
<div className={styles.profileRow}>
<img className={styles.avatar} src={`/${doctor.image}`} alt={title} />
<div className={styles.mainInfo}>
<h2 className={styles.name}>{doctor?.name}</h2>
<p className={styles.subtitle}>{doctor?.specialty}</p>
<p className={styles.subtitle}>{doctor?.role}</p>

<div className={styles.stats}>
<div className={styles.statBox}>
<div className={styles.statbox_align}>
<img src={Expirience} alt="exp" />
<div className={styles.statNum}>{doctor.experienceYears} il</div>
</div>
<div className={styles.statLabel}>Təcrübə</div>
</div>
<div className={styles.statBox}>
<div className={styles.statbox_align}>
<img src={User} alt="user" />
<div className={styles.statNum}>{doctor.patientCount}</div>
</div>
<div className={styles.statLabel}>Pasiyent sayı</div>
</div>
<div className={styles.statBox}>
<div className={styles.statbox_align}>
<img src={Star} alt="star" />
<div className={styles.statNum}>{doctor.reviewsCount}</div>
</div>
<div className={styles.statLabel}>Rəylər</div>
</div>
</div>
</div>
</div>
</div>

{/* Tabs */}
<div className={styles.tabs}>
<button
className={`${styles.tabBtn} ${tab === "info" ? styles.active : ""}`}
onClick={() => setTab("info")}
>
Məlumat
</button>
<button
className={`${styles.tabBtn} ${tab === "articles" ? styles.active : ""}`}
onClick={() => setTab("articles")}
>
Həkimin məqalələri
</button>
<button
className={`${styles.tabBtn} ${tab === "reviews" ? styles.active : ""}`}
onClick={() => setTab("reviews")}
>
Rəylər
</button>
</div>

{/* Content */}
<div className={styles.content}>
{tab === "info" && (
<>
<div className={styles.table}>
<div className={styles.row}>
<div className={styles.left}>Vəzifə</div>
<div className={styles.right}>{doctor.position}</div>
</div>
<div className={styles.rowAlt}>
<div className={styles.left}>Mərkəz</div>
<div className={styles.right}>{doctor.center}</div>
</div>
<div className={styles.row}>
<div className={styles.left}>Təhsil</div>
<div className={styles.right}>
<ul className={styles.list}>
{doctor?.education?.map((x: string) => (
<li key={`${doctor?.id}-edu}`}>{x}</li>
))}
</ul>
</div>
</div>
<div className={styles.rowAlt}>
<div className={styles.left}>Müayinə və müalicə istiqamətləri</div>
<div className={styles.right}>
<ul className={styles.list}>
{doctor.directions?.map((x: string) => (
<li key={`${doctor?.id}-dir}`}>{x}</li>
))}
</ul>
</div>
</div>
</div>
</>
)}

{tab === "articles" && (
<div className={styles.block}>
{doctor.articles?.length ? (
<ul className={styles.list}>
{doctor?.articles.map((a: Article) => (
<li key={a?.id}>
{a?.title} {a.date ? <span className={styles.muted}>({a.date})</span> : null}
</li>
))}
</ul>
) : (
<p className={styles.muted}>Məqalə yoxdur.</p>
)}
</div>
)}

{tab === "reviews" && (
<div className={styles.block}>
{doctor.reviews?.length ? (
<ul className={styles.reviewList}>
{doctor.reviews.map((r) => (
<li key={r.id} className={styles.reviewItem}>
<div className={styles.reviewHead}>
<strong>{r.name}</strong>
{typeof r.stars === "number" ? <span>⭐ {r.stars}</span> : null}
</div>
<p className={styles.muted}>{r.text}</p>
</li>
))}
</ul>
) : (
<p className={styles.muted}>Rəy yoxdur.</p>
)}
</div>
)}
</div>
</section>
);
};

export default DoctorProfile;

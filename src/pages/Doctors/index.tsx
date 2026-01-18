import { useEffect, useMemo, useState } from "react";
import styles from "./doctors.module.css";
import DoctorCard from "../Home/components/DoctorCard";
import Pagination from "../../components/Pagination";
import { useNavigate } from "react-router-dom";
import { useDoctors } from "../../utils/doctor";

const sidebarItems = [
"Tariximiz",
"Missiya və Məqsəd",
"Keyfiyyət siyasəti",
"Keyfiyyətə nəzarət",
"Sertifikatlar",
"Beynəlxalq əməkdaşlıq",
"Mərkəzlərimiz",
"Həkimlərimiz",
"Məmnunluq anketi",
];

const Doctors = () => {
const [active, setActive] = useState("Həkimlərimiz");
const [search, setSearch] = useState("");
const [page, setPage] = useState(1);
const navigate = useNavigate();
const pageSize = 4;
const { data: doctors = [], isLoading, isError, error } = useDoctors();

const normalize = (s: string) =>
s
.toLowerCase()
.replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, " ")
.replace(/\s+/g, " ")
.trim();

const filteredDoctors = useMemo(() => {
const q = normalize(search);
if (!q) return doctors;

return doctors.filter((d) => {
const name = normalize(d.name ?? "");
const nameNoDr = name
.replace(/\bdr\b/g, "")
.replace(/\s+/g, " ")
.trim();

return name.includes(q) || nameNoDr.includes(q);
});
}, [doctors, search]);

useEffect(() => {
if (page !== 1) setPage(1);
// eslint-disable-next-line react-hooks/exhaustive-deps
}, [search]);

const pagedDoctors = useMemo(() => {
const start = (page - 1) * pageSize;
return filteredDoctors.slice(start, start + pageSize);
}, [filteredDoctors, page]);

if (isLoading) return <p>Yüklənir...</p>;
if (error) return <p>Xəta: {isError}</p>;

return (
<section className={styles.wrapper}>
{/* LEFT SIDEBAR */}
<aside className={styles.sidebar}>
{sidebarItems.map((item) => (
<button
key={item}
className={`${styles.sidebarItem} ${active === item ? styles.active : ""}`}
onClick={() => setActive(item)}
>
{item}
<span className={styles.arrow}>›</span>
</button>
))}
</aside>

{/* RIGHT CONTENT */}
<div className={styles.content}>
<input
type="text"
placeholder="Həkimin Adı, Soyadı"
className={styles.search}
value={search}
onChange={(e) => {
setSearch(e.target.value);
setPage(1);
}}
/>

<div className={styles.grid}>
{filteredDoctors.length === 0 ? (
<p>Heç bir həkim tapılmadı.</p>
) : (
pagedDoctors.map((doctor) => (
<DoctorCard
key={doctor.id}
doctor={doctor}
variant="doctor_card_list"
onClick={() => navigate(`/doctors/${doctor.id}`)}
/>
))
)}
</div>

<Pagination
total={filteredDoctors.length}
page={page}
pageSize={pageSize}
onChange={setPage}
/>
</div>
</section>
);
};

export default Doctors;

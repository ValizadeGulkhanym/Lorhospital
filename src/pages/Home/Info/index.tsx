import Left from "../../../assets/arrow2.png";
import Right from "../../../assets/arrow1.png";
import styles from "../home.module.css";
import InfoCard from "./InfoCard";
import { useEffect, useRef, useState } from "react";
import { scrollByCard } from "../../../utils/slider";

export interface Info {
id?: number;
title: string;
date: string;
category: string;
image: string;
link: string;
}
const Info = () => {
const [data, setData] = useState<Info[]>([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);
const trackRef = useRef<HTMLDivElement | null>(null);
useEffect(() => {
fetch("/info.json")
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
<div className={styles.info}>
<div className={styles.heading}>
<h1>Faydalı Məlumatlar</h1>
<div className={styles.buttons}>
<button
onClick={() =>
scrollByCard(trackRef, "left", {
cardClass: styles.slide,
gap: 24,
})
}
>
<img src={Left} alt="lefticon" />
</button>
<button
onClick={() =>
scrollByCard(trackRef, "right", {
cardClass: styles.slide,
gap: 24,
})
}
>
<img src={Right} alt="righticon" />
</button>
</div>
</div>

<div ref={trackRef} className={styles.info_list}>
{data?.map((el) => (
<div key={el?.id} className={styles.slide}>
<InfoCard key={el?.id} info={el} />
</div>
))}
</div>
</div>
);
};

export default Info;

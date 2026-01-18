import { useRef } from "react";
import DoctorCard from "./components/DoctorCard";
import styles from "./home.module.css";
import Left from "../../assets/left.png";
import Right from "../../assets/right.png";
import { scrollByCard } from "../../utils/slider";
import { useDoctors } from "../../utils/doctor";
export interface Doctor {
id?: number;
name: string;
specialty: string;
role: string;
image: string;
}
const Doctors = () => {
const trackRef = useRef<HTMLDivElement | null>(null);
const { data: doctors = [], isLoading, isError, error } = useDoctors();
if (isLoading) return <p>Yüklənir...</p>;
if (error) return <p>Xəta: {isError}</p>;

return (
<>
<div className={styles.doctors_blue}>
<div className={styles.heading}>
<h1>Həkimlər</h1>
<div className={styles.buttons}>
<button
onClick={() =>
scrollByCard(trackRef, "left", {
cardClass: styles.slide,
gap: 24,
})
}
aria-label="Previous"
>
<img src={Left} alt="left" />
</button>
<button
onClick={() =>
scrollByCard(trackRef, "right", {
cardClass: styles.slide,
gap: 24,
})
}
aria-label="Next"
>
<img src={Right} alt="right" />
</button>
</div>
</div>

<div ref={trackRef} className={styles.doctors_list}>
{doctors.map((doctor) => (
<div key={doctor.id} className={styles.slide}>
<DoctorCard key={doctor.id} doctor={doctor} />
</div>
))}
</div>
</div>
</>
);
};

export default Doctors;

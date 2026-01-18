import Card from "../../../components/Card";
import type { Doctor } from "../Doctors";
import styles from "../home.module.css";
type DoctorCardProps = {
doctor: Doctor;
onClick?: () => void;
variant?: "doctor_card_home" | "doctor_card_list" | "doctor_card_profile";
};

const DoctorCard = ({
doctor,
onClick,
variant = "doctor_card_home",
}: DoctorCardProps) => {
return (
<Card
key={doctor.id}
onClick={onClick}
className={`${styles.doctor_card} ${styles[variant]}`}
image={doctor.image}
imageAlt={doctor.name}
title={doctor.name}
subtitle={doctor.specialty}
description={doctor.role}
/>
);
};

export default DoctorCard;

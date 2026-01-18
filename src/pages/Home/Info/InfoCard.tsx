import type { Info } from ".";
import styles from "./info.module.css";

type InfoCardProps = {
info: Info;
};

const InfoCard = ({ info }: InfoCardProps) => {
return (
<article className={styles.info_card}>
<div className={styles.info_imgWrap}>
<img className={styles.info_img} src={info.image} alt={info.title} />
<h3 className={styles.info_title}>{info.title}</h3>
</div>

<div className={styles.info_body}>
<p className={styles.info_date}>{info.date}</p>
<h4 className={styles.info_category}>{info.category}</h4>

<a className={styles.info_link} href={info.link}>
Ətraflı →
</a>
</div>
</article>
);
};

export default InfoCard;

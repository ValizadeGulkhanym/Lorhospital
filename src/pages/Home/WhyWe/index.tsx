import styles from "../Info/info.module.css";
import Hospital from "../../../assets/hospital.svg";
const WhyWe = () => {
return (
<div className={styles.whywe}>
<div className={styles.left}>
<h5>Nəyə görə Lor Hospital?</h5>
<p>
Lor Hospital - 2013-cu ilden fealiyyet gosteren Azerbaycanin, eles de Qafqazin
ilk ve yegane ixtisaslasmis Qulaq Burun Bogaz ve Bas-Boyun Merkezidir.
Azerbaycanda ilk Qulaq Burun Bogaz ve Bas-Boyun Merkezi olmagimizin vermis
oldugu mesuliyyetle poliklinika, laboratoriya ve funksional diaqnostika
muayinelerinden sonra pasiyentlerimize daha deqiq diaqnoz qoyularaq lazimi
mualiceler aparilir. Qusursuz xidmet anlayisini esas tutaraq Avropa
standartlarina uygun muasir mualice ve diaqnostika usullari ile xidmetlerimizin
yuksek keyfiyyetini temin edirik. Endoskopik, mikroskopik ve lazer
texnologiyalarinin istifadesi deqiq diaqnostikaya, hetta en cetin emeliyyatlar
zamani minimal travmaya, berpa dovrunu qisaltmaga ve qisa muddetde normal
gundelik heyata qayitmaga imkan yaradir.
</p>
</div>

<div className={styles.right}>
<img src={Hospital} alt="hospital" />
</div>
</div>
);
};

export default WhyWe;

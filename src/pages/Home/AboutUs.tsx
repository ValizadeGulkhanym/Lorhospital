import File from "../../assets/file.svg";
import Hug from "../../assets/Layer2.svg";
import Pasiyent from "../../assets/Layer3.svg";
import styles from "./home.module.css";
const AboutUs = () => {
return (
<div className={styles.about_us}>
<div className={styles.about_us_card}>
<img src={File} alt="file" />
<p>
Qafqazın ilk və tək <span>ixtisaslaşmış mərkəzi</span>
</p>
</div>
<div className={styles.about_us_card}>
<img src={Hug} alt="hug" />
<p>
12 illik+ <span>təcrübə</span>
</p>
</div>
<div className={styles.about_us_card}>
<img src={Pasiyent} alt="" />
<p>
Pasiyent <span> yönümlü xidmət</span>
</p>
</div>
</div>
);
};

export default AboutUs;

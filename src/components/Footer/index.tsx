import styles from "./Footer.module.css";

import Logo from "../../assets/Logo.png";
import Fb from "../../assets/Vector5.png";
import Ig from "../../assets/Vector4.png";
import Yt from "../../assets/Vector3.png";
import Wa from "../../assets/Vector2.png";

import Phone from "../../assets/phoneicon.png";
import Mail from "../../assets/mail.png";
import Pin from "../../assets/location.png";

import ArrowRight from "../../assets/arrow1.png";
import ArrowUp from "../../assets/arrowup.png";

const Footer = () => {
const goTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

return (
<footer className={styles.footer}>
<div className={styles.container}>
<div className={styles.top}>
{/* LEFT */}
<div className={styles.brand}>
<img className={styles.logo} src={Logo} alt="LOR Hospital" />
<p className={styles.brandText}>
Qafqazın ilk və yeganə <br />
<b>QULAQ BURUN BOĞAZ VƏ</b> <br />
<b>BAŞ-BOYUN MƏRKƏZİ!</b>
</p>

<div className={styles.social}>
<a
className={styles.socBtn}
target="_blank"
href="https://www.facebook.com/lorhospital"
aria-label="Facebook"
>
<img src={Fb} alt="facebook" />
</a>
<a
className={styles.socBtn}
target="_blank"
href="https://www.instagram.com"
aria-label="Instagram"
>
<img src={Ig} alt="Instagram" />
</a>
<a
className={styles.socBtn}
target="_blank"
href="https://www.youtube.com"
aria-label="YouTube"
>
<img src={Yt} alt="youtube" />
</a>
<a
className={styles.socBtn}
target="_blank"
href="https://www.whatsapp.com"
aria-label="WhatsApp"
>
<img src={Wa} alt="whatsapp" />
</a>
</div>
</div>

{/* MIDDLE */}
<div className={styles.col}>
<h4 className={styles.title}>ƏLAQƏ</h4>

<ul className={styles.list}>
<li className={styles.item}>
<img className={styles.icon} src={Phone} alt="" />
<span>*0111</span>
</li>
<li className={styles.item}>
<img className={styles.icon} src={Mail} alt="" />
<span>info@lorhospital.az</span>
</li>
<li className={styles.item}>
<img className={styles.icon} src={Pin} alt="" />
<span>Bakı ş., Nərimanov r., Əhməd Rəcəbli 19K, AZ1075</span>
</li>
</ul>
</div>

{/* RIGHT */}
<div className={styles.col}>
<h4 className={styles.title}>ABUNƏ OLUN</h4>

<ul className={styles.list}>
<li className={styles.item}>
<span className={styles.bullet}>f</span>
<span>Lor Hospital</span>
</li>
<li className={styles.item}>
<span className={styles.bullet}>◎</span>
<span>Lor Hospital</span>
</li>
</ul>

<div className={styles.askWrap}>
<input className={styles.askInput} placeholder="Sualınız var?" />
<button className={styles.askBtn} aria-label="Send">
<img src={ArrowRight} alt="" />
</button>
</div>
</div>
</div>

<div className={styles.divider} />

<button className={styles.toTop} onClick={goTop} aria-label="Back to top">
<img src={ArrowUp} alt="" />
</button>
</div>
</footer>
);
};

export default Footer;

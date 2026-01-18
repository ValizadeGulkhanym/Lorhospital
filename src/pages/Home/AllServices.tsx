import moni2 from "../../assets/moni2.svg";
import Arrow from "../../assets/arrow_outward.png";
import Whatsapp from "../../assets/Whatsapp.svg";
import Phone from "../../assets/Phone.svg";
import styles from "./home.module.css";
const AllServices = () => {
return (
<div
className={styles.all_services}
style={{
position: "relative",
backgroundImage: `url(${moni2})`,
backgroundSize: "cover",
backgroundPosition: "center",
width: "100%",
height: "586px",
}}
>
<div className={styles.services}>
<p>İxtisaslaşmış Tibbi Xidmətin Tək Ünvanı!</p>
<button>
<div>Bütün xidmətlər</div>
<img
style={{
width: "39px",
height: "39px",
background: "#14B0F9",
borderRadius: "50%",
}}
src={Arrow}
alt="arrow"
/>
</button>
</div>

<div className={styles.contact_us}>
<a
href="https://api.whatsapp.com/send/?phone=994501234567&text&type=phone_number&app_absent=0"
target="_blank"
className={`${styles.fab} ${styles.fabWhatsapp}`}
>
<img src={Whatsapp} alt="WhatsUp" />
</a>

<a className={`${styles.fab} ${styles.fabCall}`}>
<img src={Phone} alt="Phone" />
</a>
</div>
</div>
);
};

export default AllServices;

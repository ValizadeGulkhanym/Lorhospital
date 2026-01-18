import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Header from "./components/Header/header";
import Doctors from "./pages/Doctors";
import Footer from "./components/Footer";
import DoctorProfile from "./pages/Doctors/Details/DoctorPofile";

const App: React.FC = () => {
return (
<>
<Header />
<Routes>
<Route path="/" element={<Home />} />
<Route path="/doctors" element={<Doctors />} />
<Route path="doctors/:id" element={<DoctorProfile />} />
</Routes>
<Footer />
</>
);
};

export default App;

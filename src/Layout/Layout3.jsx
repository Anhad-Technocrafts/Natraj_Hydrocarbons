import { Outlet } from "react-router-dom";
import Footer from "../Components/Footer/Footer";
import Header2 from "../Components/Header/Header2";

const Layout3 = () => {
  return (
    <div>
      <Header2 />
      <Outlet />
      <Footer />
    </div>
  );
};

export default Layout3;

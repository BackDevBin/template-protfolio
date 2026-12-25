import { Outlet } from "react-router-dom";
import "./App.css";
import Banner from "./component/Banner/Banner";
import MySkill from "./component/MySkill/MySkill";
import Navbar from "./component/Navbar/Navbar";
import Protfolio from "./component/Protfolio/Protfolio";
import Service from "./component/Service/Service";
import Footer from "./component/Footer/Footer";

function App() {
  return (
    <div>
      <Navbar></Navbar>

      <Outlet></Outlet>

      <Footer></Footer>
    </div>
  );
}

export default App;

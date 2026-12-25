import React from "react";
import Banner from "../Banner/Banner";
import MySkill from "../MySkill/MySkill";
import Service from "../Service/Service";
import Protfolio from "../Protfolio/Protfolio";
import About from "../About/About";
import Contact from "../Contact/Contact";

const Home = () => {
  return (
    <div>
      <Banner></Banner>
      <MySkill></MySkill>
      <Service></Service>
      <Protfolio></Protfolio>
      <About></About>
      <Contact></Contact>
    </div>
  );
};

export default Home;

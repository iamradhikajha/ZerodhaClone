import React from "react";
import Award from "./Awards";
import Hero from "./Hero";
import Stats from "./Stats";
import Pricing from './Pricing'
import OpenAccount from "../OpenAccount";
import Education from "./Education";
import Footer from "../Footer";
import Navbar from "../Navbar";

function HomePage() {
  return (
    <>
      <Hero />
      <Award />
      <Stats />
      <Pricing />
      <Education />
      <OpenAccount />
    </>
  );
}

export default HomePage;

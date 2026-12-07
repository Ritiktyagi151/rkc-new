import React from "react";
import Heroheader from "./Heroheader";
import About from "./About";
import Banner from "./Banner";
import Categories from "./Categories";
import Product from "./Product";
import SampleWorkShowcase from "./SampleWorkShowcase";
import GalleryStrip from "./GalleryStrip";
import PromiseSection from "./Promise";
import Sellingproduct from "./Sellingproduct";
import Chooseus from "./Chooseus";
import Blog from "./Blog";
import FaqSection from "./FaqSection";
import DirectorMessage from "../../components/DirectorMessage";
import { useSEO } from "../../hooks/useSEO";

export default function Home() {
  useSEO({
    title: "RK Corporation – CNC Stone, Wood & Metal Router Manufacturer",
    description:
      "Manufacture and supply high-precision CNC stone engraving machines, woodworking routers, and metal CNC systems from Greater Noida, India. Request a quote.",
    image: "/assets/image/Product/Stone-cnc-router-machine4-head.jpg",
  });

  return (
    <div className="bg-slate-50">
      <Heroheader />
      <About />
      <Categories />
      <Banner />
      <Product />
      <SampleWorkShowcase />
      <GalleryStrip />
      <Sellingproduct />
      <Chooseus />
      <DirectorMessage showAboutLink />
      <PromiseSection />
      <Blog />
      <FaqSection />
    </div>
  );
}

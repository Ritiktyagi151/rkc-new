import React, { useEffect } from "react";
import Heroheader from '../Home/Heroheader';
import About from '../Home/About';
import Banner from '../Home/Banner';
import Categories from '../Home/Categories';
import Product from '../Home/Product';
import Promise from '../Home/Promise';
import Sellingproduct from '../Home/Sellingproduct';
import Chooseus from '../Home/Chooseus';
import Blog from '../Home/Blog';
import Section from '../Home/Section';
const Home = () => {
    useEffect(() => {
        const previousTitle = document.title;
        const headElements = [
            { tag: "meta", attributes: { name: "description", content: "Explore CNC stone engraving machines by RK Corporation, a trusted manufacturer in Greater Noida. Discover precision machines, advanced technology and reliable solutions." } },
            { tag: "meta", attributes: { name: "keywords", content: "CNC Stone Router Machine" } },
            { tag: "link", attributes: { rel: "canonical", href: "https://rkcncindia.com/" } },
        ].map(({ tag, attributes }) => {
            const element = document.createElement(tag);

            Object.entries(attributes).forEach(([key, value]) => {
                element.setAttribute(key, value);
            });

            document.head.appendChild(element);
            return element;
        });

        document.title = "RK Corporation | CNC Stone Router Machine Manufacturer";

        return () => {
            document.title = previousTitle;
            headElements.forEach((element) => element.remove());
        };
    }, []);

    return(
        <div>
            <Heroheader />
            <About />
            <Banner />
            <Categories />
            <Product />
            <Promise />
            <Sellingproduct />
            <Chooseus />
            <Blog />
            {/* <Section /> */}
        </div>
    );
};
export default Home;

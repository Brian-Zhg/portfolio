import { Header, SocialMedia } from "./Home.jsx";
import { gridfinity, gadgets } from "../data/Prints.js";
import './shenanigans.css'
import { useEffect } from "react";

function Shenanigans() {
    useEffect(() => {
        const previous = document.body.style.overflowY;
        document.body.style.overflowY = "auto";

        return () => {
            document.body.style.overflowY = previous;
        };
    }, []);
    return (
        <>
            <Header />
            <div id="subheader">
                <h1>3D Shenanigans</h1>
                <h2>Design, Prototype, Fix, Repeat</h2>
            </div>
            <div className="shenanigansBody">

                <div className="items">
                    {gridfinity.map((slide) => (
                        <>
                            <div className="thingCard ">
                                <img className="image" src={slide.image}></img>
                                <div className="textArea">
                                    <h1>{slide.title}</h1>
                                    <p>{slide.description}</p>
                                    <a href={slide.thinglink}>
                                        <button className="thing-link">Get files on Thingiverse</button>
                                    </a>
                                </div>
                            </div>
                        </>
                    ))}
                    <div className="footer">
                        <SocialMedia />
                    </div>
                </div>
            </div>
        </>

    )
}

export default Shenanigans;

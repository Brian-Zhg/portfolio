import { Header } from "./Home.jsx";
import { gridfinity, gadgets } from "../data/Prints.js";
import './shenanigans.css'

function Shenanigans() {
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
                                        <img className="thing" src="thingverse.png" ></img>
                                    </a>
                                </div>
                            </div>


                        </>
                    ))}
                </div>
            </div>
        </>

    )
}

export default Shenanigans;

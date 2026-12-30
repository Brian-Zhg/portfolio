import { Header } from "./Home.jsx";
import { gridfinity, gadgets } from "../data/Prints.js";
import './shenanigans.css'

function Shenanigans() {
    return (
        <>
            <Header />
            <div className="shenanigansBody">
                <div>
                    <h1>3D Shenanigans</h1>
                    <h2>Design, Prototype, Fix, Repeat</h2>
                </div>

                {gridfinity.map((slide) => (
                    <>
                        <div className="thingCard ">
                            <img className="image" src={slide.image}></img>
                            <h1>{slide.title}</h1>
                            <a href={slide.thinglink}>
                                <img className="thing" src="thingverse.png" ></img>
                            </a>
                        </div>


                    </>
                ))}
            </div>
        </>

    )
}

export default Shenanigans;

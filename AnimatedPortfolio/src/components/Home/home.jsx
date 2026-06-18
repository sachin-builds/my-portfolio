import React from 'react'
import "./home.css"
import man from "../../assets/man.png"
import { TypeAnimation } from "react-type-animation";
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

function Home() {

    useGSAP(()=>{
        let tl1=gsap.timeline();
        tl1.from(".line1",{
            y:80,
            duration:1,
            opacity:0
        })
        tl1.from(".line2",{
            y:80,
            duration:1,
            opacity:0
        })
        tl1.from(".line3",{
            y:80,
            duration:1,
            opacity:0
        })
        gsap.from(".righthome img",{
            x:200,
            duration:1,
            opacity:0
        })
    })

  return (
    <div id="home">
        <div className="lefthome">
             <div className="homedetails">
                <div className="line1">I'M</div>
                <div className="line2">SACHIN SAINI</div>
                {/* <div className="line3">
                    <ReactTypingEffect
                        text={["SOFTWARE DEVELOPER","FULL STACK DEVELOPER"]}
                        speed={500}
                        eraseSpeed={50}
                        eraseDelay={1000}
                        typingDelay={500}
                        cursor='_'
                    />
                </div> */}
                <TypeAnimation
                    sequence={[
                        "SOFTWARE DEVELOPER",
                        3000,
                        "MERN STACK WEB DEVELOPER",
                        3000,
                    ]}
                    wrapper="div"
                    speed={30}
                    className='line3'
                    repeat={Infinity}
                />
                <button>HIRE ME</button>
             </div>
        </div>
        <div className="righthome">
            <img src={man} alt="" />
        </div>
    </div>
  )
}

export default Home;

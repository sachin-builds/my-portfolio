import React from 'react'
import "./about.css"
import Card from '../Card/card'
import mern from '../../assets/mern.png'
import sw from '../../assets/sw.png'
import dsa from '../../assets/dsa.png'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger)

function about() {

    useGSAP(()=>{
        gsap.from(".circle",{
            x:-100,
            duration:1,
            opacity:0,
            stagger:1,
            scrollTrigger:{
                trigger:".circle",
                scroller:"body",
                scrub:2,
                start:"top 60%",
                end:"top 30%"

            }
        })
        gsap.from(".line",{
            x:-100,
            duration:1,
            opacity:0,
            stagger:1,
            scrollTrigger:{
                trigger:".line",
                scroller:"body",
                scrub:2,
                start:"top 60%",
                end:"top 30%"

            }
        })
        gsap.from(".aboutdetails h1",{
            x:-100,
            duration:1,
            opacity:0,
            stagger:1,
            scrollTrigger:{
                trigger:".aboutdetails h1",
                scroller:"body",
                scrub:2,
                start:"top 60%",
                end:"top 30%"

            }
        })
        gsap.from(".aboutdetails ul",{
            y:100,
            duration:1,
            opacity:0,
            stagger:1,
            scrollTrigger:{
                trigger:".aboutdetails ul",
                scroller:"body",
                scrub:2,
                start:"top 60%",
                end:"top 30%"

            }
        })
        // gsap.from(".rightabout .card", {
        //     x: 100,
        //     opacity: 0,
        //     duration: 1,
        //     stagger: 1,
        //     scrollTrigger: {
        //         trigger: ".rightabout",
        //         scroller: "body",
        //         start: "top 60%",
        //         end: "top 30%",
        //         scrub: 2,
        //         invalidateOnRefresh: true
        //     }
        // });
        gsap.utils.toArray(".rightabout .card").forEach((card) => {
            gsap.from(card, {
                x: 100,
                opacity: 0,
                duration: 1,
                scrollTrigger: {
                    trigger: card,
                    start: "top 70%",
                    end: "top 30%",
                    scrub: 2
                }
            });
        });
    })

  return (
    <div id="about">
        <div className="leftabout">
            <div className="circle-line">
                <div className="circle"></div>
                <div className="line"></div>
                <div className="circle"></div>
                <div className="line"></div>
                <div className="circle"></div>
            </div>
        
        <div className="aboutdetails">
            <div className="personalinfo">
                <h1>Personal Info</h1>
                <ul>
                    <li><span>NAME</span> : SACHIN SAINI</li>
                    <li><span>AGE</span> : 24 YEARS</li>
                    <li><span>GENDER</span> : MALE</li>
                </ul>
            </div>
            <div className="education">
                <h1>Education</h1>
                <ul>
                    <li><span>DEGREE</span> : MCA</li>
                    <li><span>COLLEGE</span> : NIT RAIPUR</li>
                    <li><span>BRANCH</span> : COMPUTER APPLICATION</li>
                    <li><span>CGPA</span> : 8.62</li>
                </ul>
            </div>
            <div className="skills">
                <h1>Skills</h1>
                <ul>
                    <li>MERN STACK WEB DEVELOPER</li>
                    <li>SOFTWARE DEVELOPER</li>
                    <li>DSA</li>
                </ul>
            </div>
        </div>
        </div>
        <div className="rightabout">
            <Card title="MERN STACK WEB DEVELOPER" image={mern}/>
            <Card title="SOFTWARE DEVELOPER" image={sw} id="sw-img"/>
            <Card title="DSA" image={dsa}/>
        </div>
    </div>
  )
}

export default about

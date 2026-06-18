import React from 'react'
import con from "../../assets/contact.png"
import "./contact.css"
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger)

function contact() {

    useGSAP(() => {
    gsap.from(".leftcontact img", {
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".leftcontact img",
        scroll: "body",
        scrub: 2,
        start: "top 80%",
        end: "top 30%"

      }
    })
    gsap.from("form", {
      x: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: "form",
        scroll: "body",
        scrub: 2,
        start: "top 80%",
        end: "top 30%"

      }
    })
  })


  return (
    <div id="contact">
        <div className="leftcontact">
            <img src={con} alt="" />
        </div>
        <div className="rightcontact">
            <form action="https://formspree.io/f/mqeojgqr" method='POST'>
                <h1>GET IN TOUCH</h1>
                <input name="Username" type="text" placeholder='name'/>
                <input name="Email" type="email"  placeholder='email'/>
                <textarea name="message" id="textarea" placeholder='message'></textarea>
                <input type="submit" id="btn" value="Submit"/>
            </form>
        </div>
    </div>
  )
}

export default contact

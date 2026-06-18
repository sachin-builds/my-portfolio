import React from 'react'
import Card from '../Card/card'
import "./projects.css"
import va from "../../assets/va.png"
import hh from "../../assets/hh.png"
import wc from "../../assets/wc.png"
import fw from "../../assets/fw.png"
import rr from "../../assets/rr.png"
import sm from "../../assets/sm.png"
import task from "../../assets/taskify.png"
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger)

function projects() {

  useGSAP(() => {
    gsap.from("#para", {
      y: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: "#para",
        scroll: "body",
        scrub: 2,
        start: "top 80%",
        end: "top 30%"

      }
    })
    gsap.from(".slider", {
      y: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".slider",
        scroll: "body",
        scrub: 2,
        start: "top 80%",
        end: "top 30%"

      }
    })
  })

  return (
    <div>
      <div id="projects">
        <h1 id="para">2+ YEARS EXPERIENCED IN PROJECTS</h1>
        <div className="slider">
          <Card title="HANGOUT HUB" image={hh} />
          <Card title="WEAVE CONNECT" image={wc} />
          <Card title="THE READING ROOM" image={rr} />
          <Card title="TASKIFY" image={task} />
          <Card title="SOCIAL MEDIA" image={sm} />
        </div>
      </div>
    </div>
  )
}

export default projects

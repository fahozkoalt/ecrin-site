import {useState} from 'react'
import {motion,AnimatePresence} from 'framer-motion'
import {config,secretNote} from '../data'
import Stars from './Stars'
export default function Hero(){
 const [s,setS]=useState(false)
 const f=(d:number)=>({initial:{opacity:0,y:30},animate:{opacity:1,y:0},transition:{delay:d,duration:1.1,ease:'easeOut' as const}})
 return <section id="hero" className="hero"><Stars/>
  <div className="hc"><motion.h1 {...f(.3)}>{config.girl}, hoş geldin.<br/><em>Burası bizim dünyamız.</em></motion.h1>
   <motion.p {...f(1)}>Bu siteyi uzun zamandır yapmayı  planlıyordum. Umarım hoşuna gitmiştir sevgilim.</motion.p>
   <motion.div {...f(1.7)}><button className="sign" onClick={()=>setS(!s)} aria-expanded={s}>Sevgiyle, {config.me}.</button>
    <AnimatePresence>{s&&<motion.p className="secret" initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} exit={{opacity:0,height:0}}>{secretNote}</motion.p>}</AnimatePresence></motion.div></div>
  <a href="#story" className="down" aria-label="Aşağı kaydır"><span/></a></section>
}

import {useState} from 'react'
import {motion,AnimatePresence} from 'framer-motion'
import {reasons,surprises,finalReason,config} from '../data'
export default function Reasons(){
 const [n,setN]=useState(0),[flip,setFlip]=useState<Set<number>>(new Set()),[msg,setMsg]=useState('')
 const tap=(i:number)=>{if(i>n)return;if(!flip.has(i)){setFlip(new Set(flip).add(i));const c=flip.size+1;setN(Math.max(n,i+1));if(surprises[c])setMsg(surprises[c]);if(c===100)setMsg('Hepsi bu kadar… ve daha fazlası. ♡')}}
 return <><p className="sub">Seni sevmemin nedenleri · {flip.size}/100</p>
  <div className="bar"><div style={{width:flip.size+'%'}}/></div>
  <AnimatePresence>{msg&&<motion.div className="toast" key={msg} role="status" initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} exit={{opacity:0}} onClick={()=>setMsg('')}>{msg} <small>(kapat)</small></motion.div>}</AnimatePresence>
  <div className="rg">{reasons.map((t,i)=>{const open=flip.has(i),fin=i===99,lock=i>n
   return <button key={i} className={'rc'+(open?' open':'')+(fin?' fin':'')+(lock?' lock':'')} disabled={lock} onClick={()=>tap(i)} aria-label={`${i+1}. neden`}>
    <motion.div className="in" animate={{rotateY:open?180:0}} transition={{duration:.6}}>
     <div className="fr">{fin?'♛':i+1}</div><div className="bk">{fin?<><b>{finalReason.title}</b><br/>{finalReason.text}</>:t}</div></motion.div></button>})}</div></>
}

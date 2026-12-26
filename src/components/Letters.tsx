import {useState} from 'react'
import {motion} from 'framer-motion'
import {letters,config} from '../data'
import {Modal} from './ui'
// Kalan süre (yıl / ay / gün). Süre dolduysa null döner.
const left=(d:string)=>{const now=new Date(),t=new Date(d+'T00:00:00');if(t<=now)return null
 let y=t.getFullYear()-now.getFullYear(),m=t.getMonth()-now.getMonth(),dd=t.getDate()-now.getDate()
 if(dd<0){m--;dd+=new Date(t.getFullYear(),t.getMonth(),0).getDate()}
 if(m<0){y--;m+=12}
 return `${y} yıl ${m} ay ${dd} gün`}
const long=(d:string)=>new Date(d+'T00:00:00').toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'})
export default function Letters(){
 const [op,setOp]=useState<string|null>(null),[sel,setSel]=useState<any>(null),[nope,setNope]=useState<string|null>(null)
 const open=(l:any)=>{
  if(l.unlock&&left(l.unlock)){setNope(l.id);setTimeout(()=>setNope(null),3000);return}
  setOp(l.id);setTimeout(()=>setSel(l),900)}
 const close=()=>{setSel(null);setOp(null)}
 return <><p className="sub">Kapalı zarflar. Birini seç, aç.</p>
  <div className="envs">{letters.map((l:any)=>{const o=op===l.id,k=l.unlock?left(l.unlock):null;return <div key={l.id} className="ew">
   <motion.button className={'env'+(k?' locked':'')} onClick={()=>open(l)} aria-label={k?`Kilitli mektup: ${l.title}`:'Mektubu aç: '+l.title}
    animate={nope===l.id?{x:[0,-8,8,-5,5,0]}:{x:0}} transition={{duration:.4}}>
    <motion.div className="paperpeek" animate={{y:o?-40:0}} transition={{delay:.4,duration:.5}}/><div className="pocket"/>
    <motion.div className="flap" style={{transformOrigin:'top'}} animate={{rotateX:o?180:0}} transition={{duration:.6}}/>
    {k?<i className="lk"/>:<motion.i className="seal" animate={{opacity:o?0:1}}/>}</motion.button>
   <span className="lbl">{l.title}</span>
   {k&&<span className="lkt">{nope===l.id?`Henüz zamanı gelmedi ♡ ${long(l.unlock)} tarihinde açılacak.`:`Kilitli · ${k} kaldı`}</span>}</div>})}</div>
  <Modal open={!!sel} onClose={close}>{sel&&<div className="paper"><h3>{sel.title}</h3>
   {sel.text.split('\n').map((p:string,k:number)=><motion.p key={k} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:.4+k*.7,duration:.9}}>{p}</motion.p>)}
   <motion.p className="sign" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.8}}>— {config.me}</motion.p></div>}</Modal></>
}

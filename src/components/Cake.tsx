import {useMemo,useState} from 'react'
import {motion} from 'framer-motion'
import {cake,contact} from '../data'
export default function Cake(){
 const [off,setOff]=useState<boolean[]>(Array(cake.candles).fill(false))
 const all=off.every(Boolean)
 const bits=useMemo(()=>Array.from({length:30},(_,i)=>({x:(Math.random()-.5)*360,y:-(80+Math.random()*170),r:Math.random()*540,c:['#d9c08a','#c4908a','#f2e9d8','#9ec0d8'][i%4]})),[])
 return <div className="cake"><p className="note">{all?'Dileğin kabul oldu. İyi ki doğdun!':'Önce bir dilek tut, sonra mumlara dokun.'}</p>
  <div className="cd">{off.map((o,i)=><button key={i} className="cdl" disabled={o} onClick={()=>setOff(off.map((x,j)=>j===i||x))} aria-label={`${i+1}. mumu söndür`}>
   <motion.i className="flame" animate={o?{opacity:0,scale:0}:{scale:[1,1.15,.95,1.1,1],rotate:[-3,3,-2,2,-3]}} transition={o?{duration:.3}:{duration:1.4+i*.2,repeat:Infinity}}/><b/></button>)}</div>
  <div className="cb"/>
  {all&&bits.map((b,i)=><motion.span key={i} className="cf" style={{background:b.c}} initial={{x:0,y:0,opacity:1,rotate:0}} animate={{x:b.x,y:b.y,opacity:0,rotate:b.r}} transition={{duration:1.8,ease:'easeOut'}}/>)}</div>
}
export function Reply(){
 const href=contact.whatsapp?`https://wa.me/${contact.whatsapp}`:contact.email?`mailto:${contact.email}`:''
 return href?<p style={{textAlign:'center',marginTop:'2.5rem'}}><a className="btn" href={href} target="_blank" rel="noreferrer">Bana bir şey söylemek ister misin?</a></p>:null
}

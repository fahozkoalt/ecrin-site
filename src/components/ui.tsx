import {useEffect,useState,ReactNode} from 'react'
import {motion,AnimatePresence} from 'framer-motion'
export const Photo=({src,alt}:{src?:string;alt:string})=>{
 const [bad,setBad]=useState(!src)
 return bad?<div className="ph" role="img" aria-label={alt+' için fotoğraf yer tutucusu'}><span>Fotoğraf eklenecek</span></div>
 :<img src={src} alt={alt} loading="lazy" onError={()=>setBad(true)}/>
}
export function Modal({open,onClose,children}:{open:boolean;onClose:()=>void;children:ReactNode}){
 useEffect(()=>{if(!open)return;const k=(e:KeyboardEvent)=>e.key==='Escape'&&onClose();addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[open,onClose])
 return <AnimatePresence>{open&&<motion.div className="backdrop" onClick={onClose} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
  <motion.div className="modal" role="dialog" aria-modal="true" onClick={e=>e.stopPropagation()} initial={{y:40,scale:.95,opacity:0}} animate={{y:0,scale:1,opacity:1}} exit={{y:20,opacity:0}} transition={{type:'spring',damping:26,stiffness:260}}>
   <button className="x" onClick={onClose} aria-label="Kapat" autoFocus>×</button>{children}</motion.div></motion.div>}</AnimatePresence>
}

import {useState,useEffect} from 'react'
import {motion} from 'framer-motion'
import {gallery as list} from '../data'
import {Photo,Modal} from './ui'
const sp=['tall','','wide','','','tall','wide',''],rot=[-2,1.5,-1,2,-1.5,1]
export default function Gallery(){
 const [i,setI]=useState<number|null>(null)
 const go=(d:number)=>setI(x=>x===null?x:(x+d+list.length)%list.length)
 useEffect(()=>{if(i===null)return;const k=(e:KeyboardEvent)=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[i===null])
 const cur=i!==null?list[i]:null
 return <><p className="note">Bir fotoğrafın üstüne tıkla, büyüsün. Sonra ← → tuşlarıyla ya da parmağınla kaydırarak diğerlerine geç ↓</p>
  <div className="gal">{list.map((g,k)=><motion.button key={g.id} className={'gi '+sp[k%8]} style={{rotate:rot[k%6]}} onClick={()=>setI(k)} initial={{opacity:0,scale:.9}} whileInView={{opacity:1,scale:1}} viewport={{once:true}} transition={{duration:.6}} whileHover={{rotate:0,scale:1.05,zIndex:5}} aria-label={'Fotoğrafı büyüt: '+(k+1)}>
   <Photo src={g.src} alt={'Fotoğraf '+(k+1)}/><span className="cap">{g.date||g.note}</span></motion.button>)}</div>
  <Modal open={i!==null} onClose={()=>setI(null)}>{cur&&<motion.div drag="x" dragSnapToOrigin dragElastic={.4} onDragEnd={(_,o)=>{if(o.offset.x<-60)go(1);else if(o.offset.x>60)go(-1)}}>
   <Photo src={cur.src} alt={'Fotoğraf '+(i!+1)}/><div className="mb"><small>{cur.date}</small><p className="hw">{cur.note}</p>
   <div className="pn"><button onClick={()=>go(-1)} aria-label="Önceki">←</button><span>{i!+1} / {list.length}</span><button onClick={()=>go(1)} aria-label="Sonraki">→</button></div></div></motion.div>}</Modal></>
}
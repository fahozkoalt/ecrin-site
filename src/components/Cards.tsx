import {useState} from 'react'
import {motion} from 'framer-motion'
import {Item} from '../data'
import {Photo,Modal} from './ui'
import Sky from './Sky'
const rise={initial:{opacity:0,y:50},whileInView:{opacity:1,y:0},viewport:{once:true,margin:'-80px'},transition:{duration:.8,ease:'easeOut' as const}}
function Open({it,map,onClose}:{it:Item|null;map?:boolean;onClose:()=>void}){
 return <Modal open={!!it} onClose={onClose}>{it&&<>{it.sky&&<Sky/>}{(!it.sky||it.photo)&&<Photo src={it.photo} alt={it.title}/>}<div className="mb"><small>{it.date}</small><h3>{it.title}</h3><p>{it.text}</p>
  {map&&(it.lat&&it.lng?<iframe title={'Harita: '+it.title} loading="lazy" src={`https://maps.google.com/maps?q=${it.lat},${it.lng}&z=15&output=embed`}/>:<div className="ph map"><span>Konum eklenecek{it.address?` · ${it.address}`:''}</span></div>)}</div></>}</Modal>
}
export function Timeline({items}:{items:Item[]}){
 const [sel,setSel]=useState<Item|null>(null)
 return <><div className="tl">{items.map((it,i)=><motion.button key={it.id} className={'tc '+(i%2?'r':'l')} onClick={()=>setSel(it)} {...rise} whileHover={{y:-4}}>
  <span className="dot"/><span className="tape"/><div className="img">{it.sky&&!it.photo?<Sky mini/>:<Photo src={it.photo} alt={it.title}/>}</div><small>{it.date}</small><h3>{it.title}</h3><p>{it.text}</p>{it.sky&&<small className="hint2">Dokun: o gecenin gökyüzü ✦</small>}</motion.button>)}</div><Open it={sel} onClose={()=>setSel(null)}/></>
}
export function PlaceGrid({items}:{items:Item[]}){
 const [sel,setSel]=useState<Item|null>(null)
 return <><div className="pg">{items.map((it,i)=><motion.button key={it.id} className="pc" onClick={()=>setSel(it)} {...rise} transition={{...rise.transition,delay:(i%2)*.12}} whileHover={{y:-6}}>
  <div className="img"><Photo src={it.photo} alt={it.title}/></div><div className="mb"><small>{it.address} · {it.date}</small><h3>{it.title}</h3><p>{it.text}</p></div></motion.button>)}</div><Open it={sel} map onClose={()=>setSel(null)}/></>
}

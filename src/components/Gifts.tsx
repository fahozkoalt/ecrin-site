import {useState,useEffect,useRef} from 'react'
import {motion,AnimatePresence} from 'framer-motion'
import {gifts} from '../data'
import {Photo} from './ui'
export default function Gifts(){
 const [i,setI]=useState<number|null>(null),[pr,setPr]=useState(0),box=useRef<HTMLDivElement>(null)
 const g=i!==null?gifts[i]:null
 useEffect(()=>{if(i===null)return;document.body.style.overflow='hidden';const k=(e:KeyboardEvent)=>e.key==='Escape'&&setI(null);addEventListener('keydown',k);return()=>{document.body.style.overflow='';removeEventListener('keydown',k)}},[i===null])
 useEffect(()=>{box.current?.scrollTo(0,0);setPr(0)},[i])
 const mins=g?Math.max(1,Math.round((g.intro+g.sections.map(s=>s.h+s.p).join(' ')).split(/\s+/).length/180)):0
 return <><div className="gg">{gifts.map((x,k)=><motion.button key={x.id} className="gc" onClick={()=>setI(k)} initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true}} whileHover={{y:-6}}>
   <span className="rib"/><small>Hediye {k+1} · {x.tag}</small><h3>{x.title}</h3><p>{x.intro}</p><span className="rd">Nasıl yaptım? →</span></motion.button>)}</div>
  <AnimatePresence>{g&&<motion.div className="reader" ref={box} role="dialog" aria-modal="true" aria-label={g.title} onScroll={e=>{const t=e.currentTarget;setPr(t.scrollTop/Math.max(1,t.scrollHeight-t.clientHeight))}} initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} exit={{opacity:0,y:40}}>
   <div className="prog"><i style={{transform:`scaleX(${pr})`}}/></div><button className="x" onClick={()=>setI(null)} aria-label="Kapat" autoFocus>×</button>
   <article><small>Hediye {i!+1} · {g.tag} · {g.date} · {mins} dk okuma</small><h2>{g.title}</h2><p className="lead">{g.intro}</p>
    <div className="cover"><Photo src={g.cover} alt={g.title}/></div>
    {g.sections.map(s=><section key={s.h}><h3>{s.h}</h3>{s.p.split('\n').map((p,k)=><p key={k}>{p}</p>)}</section>)}
    {g.note&&<aside>{g.note}</aside>}
    <div className="nx">{i!>0?<button onClick={()=>setI(i!-1)}>← Önceki</button>:<span/>}{i!<gifts.length-1?<button onClick={()=>setI(i!+1)}>Sonraki hediye →</button>:<button onClick={()=>setI(null)}>Kapat</button>}</div></article></motion.div>}</AnimatePresence></>
}

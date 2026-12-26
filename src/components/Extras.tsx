import {useState} from 'react'
import {motion,AnimatePresence} from 'framer-motion'
import {world,quiz,quizResults,future,futureNote,birthday,config} from '../data'
export function World(){
 const [o,setO]=useState<number|null>(null)
 return <><p className="sub">Küçük şeyler, büyük ayrıntılar.</p><div className="wg">{world.map((w,i)=><motion.div key={i} className="wc" layout initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
  <button onClick={()=>setO(o===i?null:i)} aria-expanded={o===i}><h3>{w.title}</h3><span className="pl">{o===i?'−':'+'}</span></button>
  <AnimatePresence>{o===i&&<motion.ul initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}}>{w.items.map(x=><li key={x}>{x}</li>)}</motion.ul>}</AnimatePresence></motion.div>)}</div></>
}
export function Quiz(){
 const [i,setI]=useState(0),[s,setS]=useState(0),[p,setP]=useState<number|null>(null)
 const done=i>=quiz.length,q=quiz[i]
 const next=()=>{if(p===q.answer)setS(s+1);setP(null);setI(i+1)}
 const r=quizResults[Math.min(quizResults.length-1,Math.floor(s/quiz.length*quizResults.length))]
 return <div className="quiz"><p className="sub">Cevapla bakalım.</p>
  {done?<div className="qc"><h3>{s} / {quiz.length}</h3><p className="hw">{r}</p><button className="btn" onClick={()=>{setI(0);setS(0);setP(null)}}>Tekrar dene</button></div>
  :<div className="qc"><small>Soru {i+1} / {quiz.length}</small><h3>{q.q}</h3>{q.options.map((o,k)=><button key={k} disabled={p!==null} className={'opt'+(p!==null&&k===q.answer?' good':p===k?' bad':'')} onClick={()=>setP(k)}>{o}</button>)}
   {p!==null&&<motion.p initial={{opacity:0}} animate={{opacity:1}} className="fb">{p===q.answer?q.ok:'Olsun, yine de çok tatlısın. ♡'}</motion.p>}
   {p!==null&&<button className="btn" onClick={next}>{i+1===quiz.length?'Sonucu gör':'Sonraki'}</button>}</div>}</div>
}
export function Future(){
 return <><p className="sub">Henüz yaşamadığımız ama seninle yaşamak istediğim anlar.</p>
  {future.map(g=><div key={g.title} className="fg"><h3>{g.title}</h3><div className="fi">{g.items.map(x=><motion.div key={x.t} className="fc" initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} whileHover={{y:-4,rotate:0}}><h4>{x.t}</h4><p>{x.d}</p></motion.div>)}</div></div>)}
  <p className="fnote">{futureNote}</p></>
}
export function Birthday(){
 return <div className="paper big"><span className="datestamp">29 Aralık</span><h3>{birthday.title}</h3>
  {birthday.paragraphs.map((p,i)=><motion.p key={i} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-60px'}} transition={{duration:1}}>{p}</motion.p>)}
  <p className="sign">Sevgiyle, {config.me}.</p></div>
}

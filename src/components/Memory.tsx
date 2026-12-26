import {useMemo,useState} from 'react'
import {motion} from 'framer-motion'
import {memory} from '../data'
export default function Memory(){
 const [round,setRound]=useState(0)
 const deck=useMemo(()=>memory.flatMap((m,k)=>[{k,m},{k,m}]).map(v=>({v,r:Math.random()})).sort((a,b)=>a.r-b.r).map(x=>x.v),[round])
 const [fl,setFl]=useState<number[]>([]),[ok,setOk]=useState<number[]>([]),[mv,setMv]=useState(0),[msg,setMsg]=useState('')
 const tap=(i:number)=>{if(fl.length===2||fl.includes(i)||ok.includes(deck[i].k))return
  const n=[...fl,i];setFl(n)
  if(n.length===2){setMv(mv+1);const[a,b]=n
   if(deck[a].k===deck[b].k){setOk([...ok,deck[a].k]);setMsg(deck[a].m.text);setFl([])}else setTimeout(()=>setFl([]),900)}}
 const done=ok.length===memory.length
 const again=()=>{setRound(round+1);setFl([]);setOk([]);setMv(0);setMsg('')}
 return <div className="mem"><p className="sub">Aynı anıları bul. Eşleştirdikçe küçük bir not çıkacak.</p>
  <div className="mg">{deck.map((c,i)=>{const open=fl.includes(i)||ok.includes(c.k);return <button key={i} className={'rc'+(ok.includes(c.k)?' done':'')} onClick={()=>tap(i)} aria-label={open?c.m.label:'Kapalı kart'}>
   <motion.div className="in" animate={{rotateY:open?180:0}} transition={{duration:.5}}><div className="fr">✦</div><div className="bk">{c.m.photo?<img src={c.m.photo} alt={c.m.label}/>:<span>{c.m.label}</span>}</div></motion.div></button>})}</div>
  <p className="fb mfb" role="status">{done?`Hepsini ${mv} hamlede buldun! ♡`:msg||`Hamle: ${mv}`}</p>{done&&<div style={{textAlign:'center'}}><button className="btn" onClick={again}>Tekrar oyna</button></div>}</div>
}

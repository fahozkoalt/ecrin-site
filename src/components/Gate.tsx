import {useState,FormEvent} from 'react'
import {motion} from 'framer-motion'
import {config} from '../data'
import Stars from './Stars'
const norm=(s:string)=>{s=s.trim();if(/^\d{4}$/.test(s))s=s.slice(0,2)+'.'+s.slice(2);return s.split(/\D+/).filter(Boolean).map(n=>+n).join('.')}
export default function Gate({onOpen}:{onOpen:()=>void}){
 const [v,setV]=useState(''),[err,setErr]=useState(0),[ok,setOk]=useState(false)
 const submit=(e:FormEvent)=>{e.preventDefault()
  if(norm(v)===norm(config.password)){setOk(true);setTimeout(onOpen,1500)}else setErr(n=>n+1)}
 return <motion.div className="gate" exit={{opacity:0,scale:1.06}} transition={{duration:1}}>
  <Stars/>
  <motion.form onSubmit={submit} initial={{opacity:0,y:24}} animate={{opacity:ok?0:1,y:0}} transition={{duration:1.2}}>
   <h1>Bizim hikâyemizin başladığı tarihi hatırlıyor musun?</h1>
   <motion.input key={err} className={ok?'pw ok':'pw'} value={v} onChange={e=>setV(e.target.value)} inputMode="numeric" placeholder="gg.aa" aria-label="Şifre" autoFocus
    animate={err?{x:[0,-10,10,-6,6,0]}:{}} transition={{duration:.4}}/>
   <p className="hint">İlk konuşmaya başladığımız tarih. Sadece gün ve ay ♡</p>
   <p className="err" role="alert">{err>0&&!ok&&`${config.me}'in kalbine giden tarihi bir daha düşün bakalım. ♡`}</p>
  </motion.form>
  {ok&&<motion.div className="flash" initial={{opacity:0}} animate={{opacity:[0,.9,0]}} transition={{duration:1.4}}/>}
 </motion.div>
}

import {motion} from 'framer-motion'
import {counter} from '../data'
const days=(a:string)=>Math.max(0,Math.floor((Date.now()-new Date(a).getTime())/864e5))
const toBday=()=>{const n=new Date(),t=new Date(n.getFullYear(),n.getMonth(),n.getDate()),{month:m,day:d}=counter.birthday
 let b=new Date(t.getFullYear(),m-1,d);if(b<t)b=new Date(t.getFullYear()+1,m-1,d);return Math.round((+b-+t)/864e5)}
export default function Counter(){
 const b=toBday()
 const items:[string|number,string][]=[[days(counter.talkStart),'gündür konuşuyoruz'],[days(counter.loveStart),'gündür birlikteyiz'],b===0?['Bugün','doğum günün kutlu olsun']:[b,'gün sonra doğum günün']]
 return <div className="ctr">{items.map(([v,l],i)=><motion.div key={i} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.15}}><b>{v}</b><span>{l}</span></motion.div>)}</div>
}

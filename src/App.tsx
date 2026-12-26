import {useState,ReactNode} from 'react'
import {MotionConfig,AnimatePresence} from 'framer-motion'
import Gate from './components/Gate'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Counter from './components/Counter'
import Music from './components/Music'
import Gallery from './components/Gallery'
import Letters from './components/Letters'
import Cake,{Reply} from './components/Cake'
import {World,Quiz,Future,Birthday} from './components/Extras'
import {Timeline,PlaceGrid} from './components/Cards'
import {story,places} from './data'
const S=({id,t,n,dark,children}:{id:string;t:string;n:number;dark?:boolean;children:ReactNode})=><section id={id} className={'band'+(dark?' dark':'')}><div className="sec"><span className="pgn">— sayfa {n} —</span><h2>{t}</h2>{children}</div></section>
export default function App(){
 const [open,setOpen]=useState(false)
 return <MotionConfig reducedMotion="user"><AnimatePresence>{!open&&<Gate key="g" onOpen={()=>setOpen(true)}/>}</AnimatePresence>
  {open&&<main><Nav/><Music/><Hero/><Counter/>
   <S id="story" n={1} t="Bizim Hikayeler"><p className="sub">2 Şubat'tan 15 Mart'a, ve sonrası</p><Timeline items={story}/></S>
   <S id="places" n={2} t="Yaptığımız Aktiveler"><p className="sub">Birlikte yaptıklarımız, hatırladığımız yerler</p><PlaceGrid items={places}/></S>
   <S id="gallery" n={3} t="Fotoğraflarımız"><Gallery/></S>
   <S id="letters" n={4} t="Sana Söylemek İstediklerim"><Letters/></S>
   <S id="game" n={7} t="Beni Ne Kadar Tanıyorsun?"><Quiz/></S>
   <S id="birthday" n={11} t="29 Aralık" dark><Cake/><Birthday/><Reply/></S>
   <footer>♡</footer></main>}</MotionConfig>
}

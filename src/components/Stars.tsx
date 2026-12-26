import {useEffect,useRef} from 'react'
export default function Stars(){
 const r=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{const c=r.current!,x=c.getContext('2d')!;let w=0,h=0,id=0
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
  const S=Array.from({length:90},()=>({x:Math.random(),y:Math.random(),r:Math.random()*1.3+.3,p:Math.random()*6,s:Math.random()*4e-5+1e-5}))
  const size=()=>{w=c.width=innerWidth;h=c.height=innerHeight}
  const draw=(t:number)=>{x.clearRect(0,0,w,h);for(const s of S){x.fillStyle=`rgba(244,232,216,${.3+.5*Math.sin(t*.001+s.p)})`;x.beginPath();x.arc(s.x*w,((s.y+t*s.s)%1)*h,s.r,0,7);x.fill()}if(!reduce)id=requestAnimationFrame(draw)}
  size();addEventListener('resize',size);id=requestAnimationFrame(draw)
  return()=>{cancelAnimationFrame(id);removeEventListener('resize',size)}},[])
 return <canvas ref={r} className="stars" aria-hidden="true"/>
}

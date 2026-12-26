import {useEffect,useRef,useState} from 'react'
import {sky as cfg} from '../data'
type D={stars:[number,number,number,string?][];lines:number[][][]}
const R=Math.PI/180
const lst=(y:number,m:number,d:number,h:number,tz:number,lng:number)=>{
 const jd=Date.UTC(y,m-1,d,0,Math.round((h-tz)*60))/864e5+2440587.5
 return ((280.46061837+360.98564736629*(jd-2451545)+lng)%360+360)%360}
const fmt=(h:number)=>`${String(Math.floor(h)%24).padStart(2,'0')}:${String(Math.round((h%1)*60)).padStart(2,'0')}`
export default function SkyMap({mini=false}:{mini?:boolean}){
 const cv=useRef<HTMLCanvasElement>(null),pts=useRef<{x:number;y:number;n:string}[]>([])
 const [data,setData]=useState<D|null>(null),[hour,setHour]=useState(cfg.hour),[tip,setTip]=useState('')
 useEffect(()=>{import('../sky.json').then(m=>setData(((m as any).default||m) as D))},[])
 useEffect(()=>{if(!data)return
  const draw=()=>{const c=cv.current;if(!c)return
   const w=c.clientWidth||300,h=mini?Math.round(w*.75):w,dpr=Math.min(devicePixelRatio||1,2)
   c.width=w*dpr;c.height=h*dpr;const x=c.getContext('2d')!;x.setTransform(dpr,0,0,dpr,0,0)
   const cx=w/2,cy=h/2,Rr=Math.min(cx,cy)-(mini?4:20)
   const [Y,M,D]=cfg.date.split('-').map(Number),L=lst(Y,M,D,hour,cfg.tz,cfg.lng)*R,phi=cfg.lat*R
   const proj=(ra:number,dec:number)=>{const H=L-ra*R,d=dec*R
    const alt=Math.asin(Math.sin(d)*Math.sin(phi)+Math.cos(d)*Math.cos(phi)*Math.cos(H))
    const az=Math.atan2(-Math.cos(d)*Math.sin(H),Math.sin(d)*Math.cos(phi)-Math.cos(d)*Math.sin(phi)*Math.cos(H))
    const r=Rr*Math.tan((Math.PI/2-alt)/2);return{x:cx-r*Math.sin(az),y:cy-r*Math.cos(az),alt}}
   x.clearRect(0,0,w,h);x.save();x.beginPath();x.arc(cx,cy,Rr,0,7);x.clip()
   const g=x.createRadialGradient(cx,cy,0,cx,cy,Rr);g.addColorStop(0,'#1b2650');g.addColorStop(1,'#0a0f1f');x.fillStyle=g;x.fillRect(0,0,w,h)
   x.strokeStyle='rgba(217,192,138,.35)';x.lineWidth=.8
   for(const l of data.lines){const p=l.map(q=>proj(q[0],q[1]));for(let i=1;i<p.length;i++)if(p[i].alt>0&&p[i-1].alt>0){x.beginPath();x.moveTo(p[i-1].x,p[i-1].y);x.lineTo(p[i].x,p[i].y);x.stroke()}}
   pts.current=[]
   for(const s of data.stars){const p=proj(s[0],s[1]);if(p.alt<=0)continue
    x.fillStyle='rgba(255,250,235,.92)';x.beginPath();x.arc(p.x,p.y,Math.max(.5,(5.2-s[2])*.55*(mini?.7:1)),0,7);x.fill()
    if(s[3]&&!mini){pts.current.push({x:p.x,y:p.y,n:s[3]});if(s[2]<1.6){x.fillStyle='rgba(217,192,138,.9)';x.font='12px Caveat,cursive';x.fillText(s[3],p.x+6,p.y-4)}}}
   x.restore();x.strokeStyle='rgba(217,192,138,.5)';x.lineWidth=1;x.beginPath();x.arc(cx,cy,Rr,0,7);x.stroke()
   if(!mini){x.fillStyle='#d9c08a';x.font='15px Caveat,cursive';x.textAlign='center';x.textBaseline='middle'
    x.fillText('K',cx,cy-Rr-10);x.fillText('G',cx,cy+Rr+10);x.fillText('D',cx-Rr-10,cy);x.fillText('B',cx+Rr+10,cy)}}
  draw();addEventListener('resize',draw);return()=>removeEventListener('resize',draw)},[data,hour,mini])
 const look=(e:React.PointerEvent<HTMLCanvasElement>)=>{const r=e.currentTarget.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top
  let b='',bd=22*22;for(const p of pts.current){const d=(p.x-px)**2+(p.y-py)**2;if(d<bd){bd=d;b=p.n}};setTip(b)}
 return <div className={'sky'+(mini?' mini':'')}><canvas ref={cv} onPointerMove={mini?undefined:look} onPointerDown={mini?undefined:look} aria-label="15 Mart gecesinin yıldız haritası" role="img"/>
  {!mini&&<div className="skyc"><p className="hw">{cfg.dateLabel} gecesi · {fmt(hour)} · {cfg.place}</p>
   <input type="range" min={18} max={30} step={.25} value={hour} onChange={e=>setHour(+e.target.value)} aria-label="Saat"/>
   <small>{tip?`✦ ${tip}`:'Kaydırarak gecenin ilerleyişini izle. Parlak bir yıldıza dokun, adını gör.'}</small></div>}</div>
}

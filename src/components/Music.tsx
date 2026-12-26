import {useRef,useState} from 'react'
// Müzik: dosyayı public/music/song.mp3 olarak ekle. Dosya yoksa buton görünmez.
export default function Music(){
 const a=useRef<HTMLAudioElement>(null),[on,setOn]=useState(false),[ok,setOk]=useState(true)
 const tog=()=>{const el=a.current!;if(on){el.pause();setOn(false)}else el.play().then(()=>setOn(true)).catch(()=>setOk(false))}
 return ok?<><audio ref={a} src="music/song.mp3" loop preload="metadata" onError={()=>setOk(false)}/>
  <button className="music" aria-pressed={on} aria-label={on?'Müziği durdur':'Müziği çal'} onClick={tog}>{on?'❚❚':'♪'}</button></>:null
}

import {useEffect,useState} from 'react'
export default function Nav(){
 const [on,setOn]=useState(false)
 useEffect(()=>{const f=()=>setOn(scrollY>500);f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[])
 return <header className={'nav'+(on?' on':'')}><a href="#hero" tabIndex={on?0:-1}>↑ başa dön</a></header>
}

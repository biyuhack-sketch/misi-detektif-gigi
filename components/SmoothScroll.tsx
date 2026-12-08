'use client';
import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
export default function SmoothScroll(){
 useEffect(()=>{ const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches; if(reduce)return; const lenis=new Lenis({duration:1.05,smoothWheel:true}); let raf=0; const tick=(t:number)=>{lenis.raf(t);raf=requestAnimationFrame(tick)}; raf=requestAnimationFrame(tick); return()=>{cancelAnimationFrame(raf);lenis.destroy()}; },[]);
 return null;
}

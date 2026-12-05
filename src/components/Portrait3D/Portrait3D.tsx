import React, { useEffect, useRef } from 'react';
import { createScrollPortrait } from '../../lib/scrollPortrait';
import './Portrait3D.css';
interface Props { angleDeg:number; isRestFront:boolean; reducedMotion:boolean }
export const Portrait3D: React.FC<Props> = ({angleDeg, reducedMotion}) => {
 const canvas=useRef<HTMLCanvasElement>(null);
 const controller=useRef<ReturnType<typeof createScrollPortrait>|null>(null);
 useEffect(()=>{if(!canvas.current||reducedMotion)return;const c=createScrollPortrait(canvas.current);controller.current=c;return()=>{c.dispose();controller.current=null;};},[reducedMotion]);
 useEffect(()=>{controller.current?.setProgress(reducedMotion?0:angleDeg/360);},[angleDeg,reducedMotion]);
 return <div className="portrait-turntable" role="img" aria-label="Abdul Rehman in black suit, scroll-controlled photographic turntable"><img className="portrait-base" src="/images/portrait/turntable/front.png" alt=""/><canvas ref={canvas} width={512} height={512} className="portrait-turntable-canvas" aria-hidden="true"/></div>;
};

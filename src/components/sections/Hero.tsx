"use client"

import { useEffect, useRef, useState, type FC } from "react";
import { PROFILE } from "@/lib/profile";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, GitFork as GHA } from "lucide-react";
const CC="#33E092",DR=2,GS=24,RR=100,RSTR=5,STF=0.15,DMP=0.75,PELO=0.8,PEHI=1.2,PMS=1200,SZ=440;
interface O { x: number; y: number }
const InteractiveDotGrid: FC = () => {
  const cvs = useRef<HTMLCanvasElement>(null);
  const mr = useRef<{x:number;y:number}|null>(null);
  const raf = useRef(0);
  const orbs = useRef<O[]>([]);
  const sd = useRef<{x:number;y:number;vx:number;vy:number}[]>([]);
  const t0 = useRef(Date.now());
  useEffect(() => {
    const n = Math.floor(SZ/GS), o:O[]=[], p:typeof sd.current=[];
    for(let i=0;i<n;i++) for(let j=0;j<n;j++){const cx=i*GS,cy=j*GS;o.push({x:cx,y:cy});p.push({x:cx,y:cy,vx:0,vy:0})}
    orbs.current=o; sd.current=p;
  },[]);
  useEffect(() => {
    const c=cvs.current;if(!c||!orbs.current.length)return;t0.current=Date.now();
    const loop=()=>{
      const ctx=c.getContext("2d");if(!ctx){raf.current=requestAnimationFrame(loop);return}
      ctx.clearRect(0,0,c.width,c.height);
      const el=Date.now()-t0.current,pulse=PELO+((Math.sin(el/PMS*6.28)+1)/2)*(PEHI-PELO),
        ss=sd.current,oo=orbs.current,m=mr.current;
      for(let i=0;i<ss.length;i++){
        const pd=ss[i],og=oo[i];
        let dist=Infinity;
        if(m){const dx=pd.x-m.x,dy=pd.y-m.y;dist=Math.sqrt(dx*dx+dy*dy);
          if(dist<RR&&dist>0){const f=(1-dist/RR)*RSTR;pd.vx+=(dx/dist)*f;pd.vy+=(dy/dist)*f}}
        pd.vx+=(og.x-pd.x)*STF;pd.vy+=(og.y-pd.y)*STF;pd.vx*=DMP;pd.vy*=DMP;
        pd.x+=pd.vx;pd.y+=pd.vy;
        const dp=Math.sqrt((pd.x-og.x)**2+(pd.y-og.y)**2),
          fa=m&&dist<RR?1.2:pulse+dp/(RR*2),oa=Math.max(0.3,Math.min(0.9,0.5+fa*0.3)),
          sc=Math.max(PELO,fa);
        ctx.save();ctx.translate(pd.x,pd.y);ctx.scale(sc,sc);ctx.globalAlpha=oa;
        ctx.beginPath();ctx.arc(0,0,DR,0,6.28);ctx.fillStyle=CC;ctx.fill();ctx.restore();
      }
      raf.current=requestAnimationFrame(loop);
    };
    raf.current=requestAnimationFrame(loop);
    return ()=>cancelAnimationFrame(raf.current);
  },[]);
  const onMove=(e:React.MouseEvent<HTMLCanvasElement>)=>{
    const r=cvs.current!.getBoundingClientRect();
    mr.current={x:(e.clientX-r.left)*(cvs.current!.width/r.width),y:(e.clientY-r.top)*(cvs.current!.height/r.height)};
  };
  const onLeave=()=>{mr.current=null};
  return (<div className="relative w-full h-full"><canvas ref={cvs} width={SZ} height={SZ} className="w-full h-full" style={{cursor:"crosshair"}} onMouseMove={onMove} onMouseLeave={onLeave}/></div>);
};
const MobileDotGrid: FC = () => {
  const cvs=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const c=cvs.current;if(!c)return;
    const ctx=c.getContext("2d");if(!ctx)return;
    for(let x=0;x<SZ;x+=GS) for(let y=0;y<SZ;y+=GS){ctx.beginPath();ctx.arc(x,y,DR,0,6.28);ctx.fillStyle=CC;ctx.globalAlpha=0.5;ctx.fill()}
    ctx.globalAlpha=1;
  },[]);
  return <canvas ref={cvs} width={SZ} height={SZ} className="size-[clamp(260px,28vw,440px)]" />
};
export function Hero() {
  const ct = {hidden:{opacity:0},visible:{opacity:1,transition:{staggerChildren:0.12,delayChildren:0.2}}};
  const it = {hidden:{opacity:0,y:16},visible:{opacity:1,y:0,transition:{duration:0.5,ease:[0.16,1,0.3,1] as const}}};
  const ref = useRef<HTMLDivElement>(null);
  const [isM, setM] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(max-width: 1023px)");
    setM(m.matches);
    const h = (e:MediaQueryListEvent) => setM(e.matches);
    m.addEventListener("change", h);
    return () => m.removeEventListener("change", h);
  }, []);
  return (
    <section id="home" className="relative min-h-[calc(100dvh-3.5rem)]">
      <div className="section-shell mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div variants={ct} initial="hidden" animate="visible" className="flex min-h-[calc(100dvh-3.5rem)] flex-col justify-center pt-20 pb-20 lg:flex-row lg:items-center">
          <div className="flex-1 lg:pr-16">
            <motion.div variants={it} className="mb-6">
              <span className="inline-flex items-center gap-2 rounded border border-[#33E092]/20 accent-bg px-3 py-1.5 text-[11px] font-medium tracking-[0.18em] text-[#33E092]">
                <span className="size-1.5 rounded-full bg-[#33E092]" />
                Belajar - Membangun - Terbuka terhubung
              </span>
            </motion.div>
            <motion.p variants={it} className="mb-4 text-[11px] font-medium tracking-[0.24em] text-zinc-600 uppercase">
              Mahasiswa Sistem Informasi - {PROFILE.location}
            </motion.p>
            <motion.h1 variants={it} className="max-w-2xl text-5xl font-bold text-wrap balance tracking-tight text-white md:text-6xl lg:text-7xl">
              Saya belajar dengan membangun berbagai hal di web.
            </motion.h1>
            <motion.p variants={it} className="mt-5 max-w-2xl text-pretty text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
              Saya berusia {PROFILE.age} tahun, dengan latar belakang PPLG di SMK, kini mempelajari Sistem Informasi. Portofolio ini adalah tempat saya mendokumentasikan hal-hal yang saya pelajari dan bangun.
            </motion.p>
            <motion.div variants={it} className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-[0.375rem] bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:bg-zinc-200 active:bg-zinc-300 active:scale-[0.98]">
                Lihat Proyek <ArrowRight className="size-4" />
              </a>
              <a href="#contact" className="text-sm text-zinc-400 underline underline-offset-4 transition hover:text-white">Hubungi Saya</a>
              <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="inline-flex size-9 items-center justify-center rounded-[0.375rem] border border-zinc-800 bg-zinc-900 text-zinc-400 transition hover:border-zinc-600 hover:text-white active:scale-[0.98]" aria-label="GitHub">
                <GHA className="size-4" />
              </a>
            </motion.div>
          </div>
          <motion.div variants={it} className="mt-12 flex flex-1 items-center justify-center lg:mt-0">
             <div ref={ref} className="relative size-[clamp(260px,28vw,440px)]">
               <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                 <span className="text-[180px] font-bold tracking-tighter text-zinc-900 select-none leading-none">:D</span>
               </div>
               {isM ? <MobileDotGrid /> : <InteractiveDotGrid /> }
             </div>
          </motion.div>
        </motion.div>
      </div>
      <motion.a href="#about" initial={{opacity:0}} animate={{opacity:1,y:[0,6,0]}} transition={{opacity:{delay:1},y:{duration:1.5,repeat:Infinity,repeatType:"reverse"}}} className="absolute bottom-8 left-1/2 -translate-x-1/2 text-zinc-700 transition hover:text-zinc-400" aria-label="Gulir ke tentang">
        <ArrowDown className="size-4" />
      </motion.a>
    </section>
  );
}

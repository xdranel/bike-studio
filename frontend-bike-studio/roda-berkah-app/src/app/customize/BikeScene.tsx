"use client";
import {useEffect,useRef,useState} from "react";

export type AnatomyPart = {
  id: string; label: string; group: string; category: string; description: string;
  anchor: [number,number,number,number]; exploded: [number,number,number,number];
  images: Record<string,string>;
};
export type Anatomy = {
  profile_id: string; bike_type: string; style: string; label: string;
  canvas: [number,number]; whole: Record<string,string>; nodes: AnatomyPart[];
};

export function BikeScene({anatomy,title,color,selected,onSelect}:{
  anatomy:Anatomy;title:string;color:string;selected:string;onSelect:(part:AnatomyPart)=>void;
}){
  const [view,setView]=useState<"assembled"|"exploding"|"exploded"|"assembling">("assembled");
  const [showNames,setShowNames]=useState(false);
  const [zoom,setZoom]=useState(false);
  const [failed,setFailed]=useState<Record<string,boolean>>({});
  const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
  useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[]);
  const out=view==="exploding"||view==="exploded";
  const transitioning=view==="exploding"||view==="assembling";
  const action=out?"Rakit kembali":"Urai komponen";
  const namesVisible=view==="exploded"&&showNames;
  const whole=anatomy.whole[color]||anatomy.whole.black;
  const [width,height]=anatomy.canvas;

  function toggle(){
    if(transitioning)return;
    setShowNames(false);
    setZoom(false);
    setView(out?"assembling":"exploding");
    if(timer.current)clearTimeout(timer.current);
    timer.current=setTimeout(()=>setView(out?"assembled":"exploded"),
      window.matchMedia("(prefers-reduced-motion: reduce)").matches?0:850);
  }

  return <section className="xc-visual" aria-label="Anatomi sepeda rekomendasi">
    <div className="xc-scene-top">
      <h2>{title}</h2>
      <div className="studio-scene-controls">
        {view==="exploded"&&!namesVisible&&<button type="button" className="xc-outline studio-zoom-control"
          aria-pressed={zoom} onClick={()=>setZoom(value=>!value)}>
          {zoom?"Ukuran normal":"Perbesar"}
        </button>}
        {view==="exploded"&&<button type="button" className="xc-outline studio-name-toggle" aria-pressed={showNames}
          onClick={()=>setShowNames(visible=>!visible)}>
          {showNames?"Sembunyikan nama sparepart":"Tampilkan nama sparepart"}
        </button>}
        <button type="button" className="xc-outline" disabled={transitioning} onClick={toggle}>{action}</button>
      </div>
    </div>
    {view==="exploded"&&(zoom||namesVisible)&&<p className="studio-zoom-hint">Geser gambar untuk melihat semua komponen.</p>}
    <div className={"studio-scene-viewport"+(zoom||namesVisible?" studio-scene-wide":"")}>
    <div className={"xc-scene xc-"+view} data-testid="bike-scene" data-view={view} style={{aspectRatio:width+" / "+height}}>
      <button className="xc-whole-button" disabled={transitioning} onClick={toggle}
        aria-label="Klik sepeda untuk mengurai komponen" hidden={view==="exploded"}>
        {failed[whole]?<span className="xc-image-error">Gambar gagal dimuat. Gunakan tombol Urai komponen.</span>:
          <img data-testid="bike-whole" src={whole} alt={title} onError={()=>setFailed(images=>({...images,[whole]:true}))}/>}
      </button>
      <div className="xc-parts" aria-hidden={view!=="exploded"} style={{visibility:view==="assembled"?"hidden":"visible"}}>
        {anatomy.nodes.map(node=>{
          const [ax,ay,aw,ah]=node.anchor;
          const [ex,ey,ew,eh]=node.exploded;
          const scale=out?Math.min(ew/aw,eh/ah):1;
          const dx=out?(ex+(ew-aw*scale)/2-ax)/aw*100:0;
          const dy=out?(ey+(eh-ah*scale)/2-ay)/ah*100:0;
          const image=node.images[color]||node.images.default||Object.values(node.images)[0];
          return <button key={node.id} data-anatomy={node.id} aria-label={"Lihat "+node.label} aria-pressed={selected===node.id}
            disabled={view!=="exploded"} tabIndex={view==="exploded"?0:-1} onClick={()=>onSelect(node)}
            className={"xc-part"+(selected===node.id?" xc-selected":"")}
            style={{left:ax/width*100+"%",top:ay/height*100+"%",width:aw/width*100+"%",height:ah/height*100+"%",
              transform:"translate("+dx+"%, "+dy+"%) scale("+scale+")"}}>
            {failed[image]?<span className="xc-image-error">Aset tidak termuat</span>:
             <img data-testid={"part-"+node.id} src={image} alt="" draggable={false}
               onError={()=>setFailed(images=>({...images,[image]:true}))}/>}
          </button>;
        })}
      </div>
      {namesVisible&&<div className="studio-part-names" aria-hidden="true">
        {anatomy.nodes.map(({id,label,exploded:[x,y,w,h]})=>
          <span key={id} className={selected===id?"studio-current-name":undefined}
            style={{left:(x+w/2)/width*100+"%",top:(y+h+5)/height*100+"%"}}>{label}</span>
        )}
      </div>}
      {view==="assembled"&&<p className="xc-scene-hint">Klik sepeda untuk mengurai komponen.</p>}
    </div>
    </div>
  </section>;
}

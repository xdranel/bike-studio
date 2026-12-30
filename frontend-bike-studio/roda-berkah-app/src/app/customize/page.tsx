"use client";
import {useRef,useState,type FormEvent} from "react";
import Image from "next/image";
import Link from "next/link";
import {instagramDmUrl} from "../contact";
import {BikeScene,type Anatomy} from "./BikeScene";
import "./Studio.css";

type Result={bike:string;chosenColor:string|null;color:string;colorLabel:string;label:string;style:string;reason:string;source:"gemini"|"local"|"catalog";anatomyUrl:string};
type CatalogOption={bike:string;label:string;image:string};
type DemoAnatomy=Anatomy&{details:{label:string;image:string;description:string}[]};
const examples=[
  {label:"Untuk kuliah",prompt:"Sepeda merah buat kuliah dan naik KRL"},
  {label:"Jalan tanah",prompt:"MTB hijau untuk jalan tanah"},
  {label:"Jarak jauh",prompt:"Road Bike biru untuk aspal jarak jauh"},
  {label:"Fixie",prompt:"Fixie warna hitam"},
  {label:"26 Classic",prompt:"Aku mau 26 Classic hijau mint untuk bersepeda santai."},
];
const bikeLabels: Record<string,string>={mtb:"MTB",folding_bike:"Folding Bike",road_bike:"Road Bike",fixie:"Fixie",classic_26:"26 Classic"};

export default function Customize(){
  const [prompt,setPrompt]=useState(""),[lastPrompt,setLastPrompt]=useState("");
  const [result,setResult]=useState<Result|null>(null),[anatomy,setAnatomy]=useState<DemoAnatomy|null>(null);
  const [selected,setSelected]=useState("frame"),[busy,setBusy]=useState(false),[error,setError]=useState("");
  const [options,setOptions]=useState<CatalogOption[]>([]);
  const composer=useRef<HTMLTextAreaElement>(null);
  const componentDetails=useRef<HTMLElement>(null);
  const part=anatomy?.nodes.find(node=>node.id===selected);
  function send(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    const text=prompt.trim();
    if(!text)return;
    void loadRecommendation({prompt:text,previous:result&&{bike:result.bike,color:result.chosenColor}},text);
  }
  async function loadRecommendation(payload:object, text:string){
    if(busy)return;
    setBusy(true);
    setError("");
    try{
      const response=await fetch("/api/demo-recommend",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify(payload),
      });
      const data=await response.json();
      if(!response.ok){
        setOptions(Array.isArray(data.options)?data.options:[]);
        if(Array.isArray(data.options)&&data.options.length){
          setResult(null);
          setAnatomy(null);
          setLastPrompt(text);
          setPrompt("");
        }
        throw new Error(data.error||"Rekomendasi belum dapat diproses.");
      }
      const next=data as Result;
      const assetResponse=await fetch(next.anatomyUrl);
      if(!assetResponse.ok)throw new Error("Aset sepeda belum tersedia.");
      const asset:DemoAnatomy=await assetResponse.json();
      if(asset.bike_type!==next.bike||!asset.whole[next.color]||asset.nodes.some(node=>!node.images[next.color]))
        throw new Error("Aset belum lengkap untuk jenis dan warna ini.");
      if(result?.bike!==next.bike)setSelected("frame");
      setResult(next);
      setAnatomy(asset);
      setOptions([]);
      setLastPrompt(text);
      setPrompt("");
    }catch(failure){
      setError(failure instanceof Error?failure.message:"Rekomendasi belum dapat diproses.");
    }finally{setBusy(false)}
  }
  function reset(){
    setResult(null);setAnatomy(null);setSelected("frame");setPrompt("");setLastPrompt("");setError("");setOptions([]);
    composer.current?.focus();
  }
  const inSession=!!result||options.length>0;
  return <div className={`xc-page customize-page ${inSession?"studio-session":"studio-welcome"}`}>
    <header className="site-bar">
      <Link href="/" className="studio-back" aria-label="Kembali ke landing page Roda Berkah">
        <Image src="/assets/roda-berkah-logo.png" width={4096} height={700}
          className="site-bar-logo" sizes="(max-width: 639px) 116px, 178px" alt="" />
      </Link>
      <span className="studio-wordmark">Bike Studio</span>
    </header>
    <main className="xc-main">
      <section className="customize-conversation" aria-label="Percakapan Bike Studio">
        {!inSession?<div className="studio-greeting">
          <h1>Mau bersepeda ke mana?</h1>
          <p>Ceritakan rute, kebutuhan, atau warna yang kamu mau.</p>
        </div>:null}
        {lastPrompt&&<p className="customize-last">{lastPrompt}</p>}
        <form className="customize-composer" onSubmit={send}>
          <textarea ref={composer} rows={2} maxLength={600} aria-label="Kebutuhan sepeda" disabled={busy} value={prompt}
            onChange={event=>setPrompt(event.target.value)}
            placeholder={result?"Contoh: ubah warnanya jadi biru.":"Contoh: aku butuh sepeda merah buat kuliah dan naik KRL."}
            onKeyDown={event=>{
              if(event.key==="Enter"&&!event.shiftKey&&!event.nativeEvent.isComposing){
                event.preventDefault();event.currentTarget.form?.requestSubmit();
              }
            }}/>
          <button type="submit" className="xc-primary" disabled={busy||!prompt.trim()}>
            {busy?"Meracik…":result?"Kirim perubahan":"Buat sepeda saya"}
          </button>
        </form>
        <span role="status" className={busy?"studio-loading":"sr-only"}>
          {busy?"Mencocokkan kebutuhan dengan jenis, warna, dan aset…":""}
        </span>
        {!inSession&&!busy&&<div className="studio-examples" aria-label="Contoh kebutuhan sepeda">
          {examples.map(example=><button key={example.label} type="button" onClick={()=>{
            setPrompt(example.prompt);composer.current?.focus();
          }}>{example.label}</button>)}
        </div>}
        {error&&<p role="alert" className="xc-error">{error}</p>}
      </section>
      {options.length>0&&<section className="studio-catalog" aria-labelledby="studio-catalog-title">
        <h2 id="studio-catalog-title">Sepeda yang tersedia</h2>
        <div className="studio-catalog-grid">
          {options.map(option=>{
            const title=bikeLabels[option.bike]??option.label;
            return <button key={option.bike} type="button" className="studio-catalog-bike"
              aria-label={"Pilih "+title} disabled={busy}
              onClick={()=>void loadRecommendation({selectedBike:option.bike},"Pilih "+title)}>
              <Image src={option.image} width={420} height={280} alt="" unoptimized />
              <span>{title}</span>
            </button>;
          })}
        </div>
      </section>}
      {result&&anatomy?<div className="xc-workspace customize-workspace">
        <BikeScene key={anatomy.profile_id} anatomy={anatomy} title={bikeLabels[result.bike] ?? result.label}
          color={result.color} selected={selected} onSelect={node=>{
            setSelected(node.id);
            if(window.matchMedia("(max-width: 700px)").matches){
              const motion=window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth";
              componentDetails.current?.scrollIntoView({block:"nearest",behavior:motion});
            }
          }}/>
        <aside className="xc-sidebar">
          <section className="xc-card customize-recommendation">
            <p className="xc-eyebrow">{result.source==="catalog"?"PILIHANMU":"REKOMENDASI"}</p>
            <h2 data-testid="recommendation-title">{bikeLabels[result.bike] ?? result.label}</h2>
            <p>{result.reason.replace(/\s*\u2014\s*/gu,", ")}</p>
          </section>
          {part&&<section ref={componentDetails} className="xc-card" data-testid="component-education">
            <p className="xc-eyebrow">KENALI BAGIANNYA</p><h2>{part.label}</h2>
            <img className="xc-detail-preview" src={part.images[result.color]} alt={part.label}/>
            <p>{part.description}</p>
            {!!anatomy.details?.length&&<details><summary>Detail komponen tambahan</summary>
              {anatomy.details.map(detail=><figure key={detail.label} className="studio-detail">
                <img src={detail.image} alt=""/><figcaption><strong>{detail.label}</strong><p>{detail.description}</p></figcaption>
              </figure>)}
            </details>}
          </section>}
        </aside>
      </div>:null}
      {inSession&&<div className="studio-reset-row">
        {result&&<a className="studio-consult" href={instagramDmUrl} target="_blank" rel="noopener noreferrer">
          Konsultasi via Instagram
        </a>}
        <button type="button" className="customize-reset" disabled={busy} onClick={reset}>Mulai baru</button>
      </div>}
    </main>
  </div>;
}

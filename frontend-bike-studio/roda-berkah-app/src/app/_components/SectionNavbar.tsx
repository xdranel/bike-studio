import Image from "next/image";
import Link from "next/link";
import {useRef,useState,type RefObject} from "react";

type Section = {
  sectionName: string;
  sectionRef: RefObject<HTMLDivElement | null>;
};

export default function SectionNavbar({currentSection,sectionListWithRef}:{
  currentSection:string|null;
  sectionListWithRef:Section[];
}){
  const [menuOpen,setMenuOpen]=useState(false);
  const menuButton=useRef<HTMLButtonElement>(null);

  return <header className="site-bar landing-nav" onKeyDown={event=>{
    if(event.key==="Escape"&&menuOpen){
      setMenuOpen(false);
      menuButton.current?.focus();
    }
  }}>
    <Image src="/assets/roda-berkah-logo.png" width={4096} height={700}
      sizes="(max-width: 639px) 116px, 178px" className="site-bar-logo" alt="Roda Berkah"/>
    <div className="landing-nav-actions">
      <button type="button" className="landing-nav-menu" ref={menuButton} aria-expanded={menuOpen}
        aria-controls="landing-nav-sections" onClick={()=>setMenuOpen(open=>!open)}>Menu</button>
      <nav id="landing-nav-sections" aria-label="Bagian landing page"
        className={"landing-nav-sections"+(menuOpen?" is-open":"")}>
        {sectionListWithRef.map(({sectionName,sectionRef})=>
          <button key={sectionName} type="button" aria-current={currentSection===sectionName?"location":undefined}
            onClick={()=>{
              setMenuOpen(false);
              const behavior=window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth";
              sectionRef.current?.scrollIntoView({behavior});
            }}>{sectionName}</button>
        )}
      </nav>
      <Link className="landing-nav-studio" href="/customize">Bike Studio</Link>
    </div>
  </header>;
}

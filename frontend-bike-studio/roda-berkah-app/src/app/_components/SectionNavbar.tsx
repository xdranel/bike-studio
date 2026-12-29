import Image from "next/image";
import '../globals.css';
import React from "react";

interface SectionListWithRef {
  sectionName: string,
  sectionRef: React.RefObject<HTMLDivElement | null>
}

function SectionNavbar({currentSection, sectionListWithRef}: {currentSection: string | null, sectionListWithRef: SectionListWithRef[]}) {

  return (
    <div className='w-full aspect-1440/100 sticky top-0 px-[6.944vw] py-[2.292vw] flex flex-row justify-between items-center bg-page z-50'>
      <Image src='/assets/roda-berkah-logo.png' width={500} height={300} className='w-[13.88vw] max-sm:w-[20.82vw] aspect-auto object-cover' alt="" />

      <div className='flex flex-row justify-end items-center'>
        <div className='flex flex-row mr-[2.77vw] gap-x-[2.5vw] items-end'>
          {sectionListWithRef.map(({sectionName, sectionRef}, index) => (
            <SectionNav key={index} sectionName={sectionName} currentSection={currentSection} sectionRef={sectionRef}/>
          ))}
        </div>

        <a className='flex justify-center items-center w-[10.833vw] max-sm:w-[16.249vw] aspect-156/59 bg-primary-brand rounded-[1.388vw] font-medium text-[1.388vw] max-sm:text-[2.082vw] text-accent-1-text' href='#'>
          Bike Studio
        </a>
      </div>
    </div>
  )
}

function SectionNav({currentSection, sectionName, sectionRef}: {currentSection: string | null, sectionName: string, sectionRef: React.RefObject<HTMLDivElement | null>}){

  return (
    <button className='flex flex-col items-center cursor-pointer' onClick={() => sectionRef.current?.scrollIntoView({ behavior: "smooth" })}>
      <p className={'block text-[1.388vw] max-sm:text-[2.082vw] font-medium ' +
                    (currentSection === sectionName ? 'text-accent-2-text' : 'text-primary-text')
      }>
        {sectionName}
      </p>

      {currentSection === sectionName ? (
        <div className='mt-[0.694vw] h-[0.138vw] w-[2.77vw] bg-primary-text'></div>
      ) : (
        <></>
      )}
    </button>
  )
}

export default SectionNavbar
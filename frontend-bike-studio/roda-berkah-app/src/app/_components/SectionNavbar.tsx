import Image from "next/image"
import '../globals.css'

function SectionNavbar({currentSection, sectionList}: {currentSection: string | null, sectionList: string[]}) {

  return (
    <div className='w-full aspect-1440/100 sticky top-0 px-[6.944vw] py-[2.292vw] flex flex-row justify-between items-center bg-page z-50'>
      <Image src='/assets/roda-berkah-logo.png' width={500} height={300} className='w-[13.88vw] max-sm:w-[20.82vw] aspect-auto object-cover' alt="" />

      <div className='flex flex-row justify-end items-center'>
        <div className='flex flex-row mr-[2.77vw] gap-x-[2.5vw] items-end'>
          {sectionList.map((navName, index) => (
            <SectionNav key={index} sectionName={navName} currentSection={currentSection}/>
          ))}
        </div>

        <a className='flex justify-center items-center w-[10.833vw] max-sm:w-[16.249vw] aspect-156/59 bg-primary-brand rounded-[1.388vw] font-medium text-[1.388vw] max-sm:text-[2.082vw] text-accent-1-text' href='#'>
          Bike Studio
        </a>
      </div>
    </div>
  )
}

function SectionNav({currentSection, sectionName}: {currentSection: string | null, sectionName: string}){

  return (
    <a className='flex flex-col items-center' href='#'>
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
    </a>
  )
}

export default SectionNavbar
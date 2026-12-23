"use client";
import React, { useState } from "react";
import "./priceList.css";
import { PriceListCard } from "../page";
import Footer from "../_components/Footer";

export default function Page() {
  return (
    <div className="w-full bg-linear-[to_bottom,#FFFFFF_0%,#D4E0E8_25%,#A9C1D1_50%,#4685B1_100%]">
      
      <div className='w-full px-[4.444vw] pt-[9.444vw] pb-[3.541vw]'>
        <div className="w-full mb-[3.541vw] max-sm:mb-[calc(3.541vw*1.5)]">
          <Header />
        </div>

        <div className="w-full mb-[2.569vw] max-sm:mb-[calc(2.569vw*1.5)]">
          <PriceList />
        </div>

        <div className='w-full mb-[3.541vw] max-sm:mb-[calc(3.541vw*1.5)]'>
          <ServicePriceDetails />
        </div>
      </div>

      <Footer />

    </div>
  );
}

function Header() {
  return (
    <div className="w-full flex flex-row max-sm:flex-col items-center max-sm:items-start bg-primary-brand rounded-[2.083vw] gap-x-[5.902vw] gap-y-[calc(5.902vw/2)] px-[6.666vw] py-[3.888vw]">
      {" "}
      {/**gap x = 85px */}
      <p className="flex-[56.85] max-sm:flex-0 text-[3.333vw] text-wrap font-manrope font-bold text-white tracking-[-0.043em] leading-[1.2em]">
        RAWAT SEPEDAMU.
        <br /> SIAP UNTUK JALAN LAGI.
      </p>
      <div className="w-px h-[9.027vw] max-sm:w-full max-sm:h-px bg-white"></div>
      <p className="flex-[43.15] max-sm:flex-0 text-[1.666vw] max-sm:text-[calc(1.666vw*1.5)] text-wrap font-manrope font-extrabold text-white leading-[1.45em]">
        Jelajahi daftar layanan dan harga. Seluruh pekerjaan ditampilkan agar
        mudah dibandingkan.
      </p>
    </div>
  );
}

function PriceList() {
  const basicCardTheme = {
    titleColor: "#000000",
    subtitleColor: "#474747",
    priceTextColor: "#0F2543",
    descriptionTextColor: "#193D6F",
    backgroundColor: "#FFFFFF",
    accentColor: "#9AB2FF",
  };

  const PremiumCardTheme = {
    titleColor: "#FFFFFF",
    subtitleColor: "#F4FAF7",
    priceTextColor: "#FFFFFF",
    descriptionTextColor: "#FFFFFF",
    backgroundColor: "#496995",
    accentColor: "#D1DCFF",
  };

  const cardContent = [
    {
      cardTitle: "Servis standar",
      cardSubtitle: "SINGLE SPEED",
      price: "Rp150.000",
      description:
        "Pemeriksaan dan pembersihan komponen kecuali wheelset, regrease komponen yang perlu dilumasi, serta cek tekanan angin.",
    },
    {
      cardTitle: "Servis total",
      cardSubtitle: "SINGLE SPEED",
      price: "Rp200.000",
      description:
        "Pemeriksaan dan pembersihan termasuk wheelset, regrease komponen yang perlu dilumasi, truing wheelset, serta cek tekanan angin.",
    },
    {
      cardTitle: "Servis standar",
      cardSubtitle: "MULTISPEED",
      price: "Rp200.000",
      description:
        "Pemeriksaan dan pembersihan komponen kecuali wheelset, regrease komponen yang perlu dilumasi, serta cek tekanan angin.",
    },
    {
      cardTitle: "Servis total",
      cardSubtitle: "MULTISPEED",
      price: "Rp250.000",
      description:
        "Pemeriksaan dan pembersihan termasuk wheelset, regrease komponen yang perlu dilumasi, truing wheelset, serta cek tekanan angin.",
    },
  ];

  const premiumIndex: number = 3;

  return (
    <div className="w-full flex flex-col">
      <p className="text-[2.777vw] max-sm:text-[calc(2.777vw*2)] font-manrope text-[#141D34] font-extrabold tracking-[-0.6px] leading-[1.45em] mb-[2.499vw] max-sm:mb-[calc(2.499vw*3)]">
        Paket servis
      </p>

      <div className="price-list-container">
        {cardContent.map((elm, index) => (
          <div
            key={index}
            style={
              {
                padding: 0,
              } as React.CSSProperties
            }
            className={
              "price-card " +
              (index === premiumIndex
                ? "drop-shadow-[7px_9px_4px_rgba(0,0,0,0.25)]"
                : "ring-1 ring-black")
            }
          >
            <PriceListCard
              priceListCardTheme={
                index === premiumIndex ? PremiumCardTheme : basicCardTheme
              }
              priceListCardContent={elm}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

interface BikeComponentServicePriceDetailsContent {
    componentNumber: string,
    componentName: string,
    componentDescription?: string,
    serviceAndPrice: {serviceName: string, price: string}[],
    serviceNotes?: string
}

function ServicePriceDetails() {
  const servicePriceDetails: BikeComponentServicePriceDetailsContent[] = [
    {
      componentNumber: "01",
      componentName: "Bar-set & fork",
      componentDescription: "Headset, steerer tube, dan perlengkapan setang.",
      serviceAndPrice: [
        {
          serviceName: "Headset",
          price: "Mulai Rp50.000",
        },
        {
          serviceName: "Potong steerer tube alloy",
          price: "Rp35.000",
        },
        {
          serviceName: "Potong steerer tube carbon",
          price: "Rp50.000",
        },
        {
          serviceName: "Pasang bartape single speed",
          price: "Rp35.000",
        },
        {
          serviceName: "Pasang bartape multispeed",
          price: "Rp40.000",
        },
        {
          serviceName: "Pasang handgrip",
          price: "Rp10.000",
        },
        {
          serviceName: "Pasang bar-set",
          price: "Rp10.000",
        },
      ],
      serviceNotes:
        "Pasang bar-set tidak termasuk pemasangan bartape atau handgrip.",
    },
    {
      componentNumber: "02",
      componentName: "Drivetrain",
      componentDescription: "Penggantian dan penyetelan komponen penggerak.",
      serviceAndPrice: [
        {
          serviceName: "Ganti bottom bracket",
          price: "Rp50.000",
        },
        {
          serviceName: "Servis bottom bracket",
          price: "Mulai Rp50.000",
        },
        {
          serviceName: "Ganti crankset",
          price: "Mulai Rp30.000",
        },
        {
          serviceName: "Ganti pedal",
          price: "Rp15.000",
        },
        {
          serviceName: "Ganti rantai",
          price: "Rp30.000",
        },
        {
          serviceName: "Ganti cogset",
          price: "Rp30.000",
        },
        {
          serviceName: "Install & adjust RD",
          price: "Mulai Rp30.000",
        },
        {
          serviceName: "Adjust RD",
          price: "Mulai Rp15.000",
        },
        {
          serviceName: "Adjust FD",
          price: "Mulai Rp15.000",
        },
        {
          serviceName: "Ganti sprocket",
          price: "Rp30.000",
        },
      ],
      serviceNotes:
        "RD: pemindah gigi belakang. FD: pemindah gigi depan.",
    },
    {
      componentNumber: "03",
      componentName: "Wheelset",
      componentDescription: "Perawatan hub, ban, serta perakitan dan pelurusan roda.",
      serviceAndPrice: [
        {
          serviceName: "Repair/regrease hub",
          price: "Rp35.000 / hub",
        },
        {
          serviceName: "Pasang ban luar & dalam",
          price: "Rp10.000 / rims",
        },
        {
          serviceName: "Rakit & truing wheelset alloy, sepasang",
          price: "Rp150.000",
        },
        {
          serviceName: "Rakit & truing wheelset carbon, sepasang",
          price: "Rp200.000",
        },
        {
          serviceName: "Rakit & truing ruji pipih, sepasang",
          price: "Rp50.000",
        },
        {
          serviceName: "Truing saja wheelset alloy, sepasang",
          price: "Rp100.000",
        },
        {
          serviceName: "Truing saja wheelset carbon, sepasang",
          price: "Rp130.000",
        },
      ],
      serviceNotes:
        "Garansi rakit dan truing 1 kali. Satuan rims mengikuti poster.",
    },
    {
      componentNumber: "04",
      componentName: "Brake",
      componentDescription: "Pemasangan, penyetelan, dan perawatan rem.",
      serviceAndPrice: [
        {
          serviceName: "Brake bleeding",
          price: "Mulai Rp45.000 / brake",
        },
        {
          serviceName: "Pemasangan & setting rem disc brake",
          price: "Mulai Rp100.000",
        },
        {
          serviceName: "Pemasangan & setting rem non-disc brake",
          price: "Mulai Rp80.000",
        },
        {
          serviceName: "Penggantian rotor disc",
          price: "Rp30.000",
        },
        {
          serviceName: "Penggantian brake pad, depan dan belakang",
          price: "Rp20.000",
        },
      ],
      serviceNotes:
        "Harga bleeding dihitung per rem.",
    },
    {
      componentNumber: "05",
      componentName: "Layanan lainnya",
      componentDescription: "Perakitan, pembongkaran, pengemasan, dan pencucian.",
      serviceAndPrice: [
        {
          serviceName: "Rakit sepeda single speed",
          price: "Mulai Rp150.000",
        },
        {
          serviceName: "Rakit sepeda multispeed",
          price: "Mulai Rp250.000",
        },
        {
          serviceName: "Bongkar sepeda",
          price: "Mulai Rp75.000",
        },
        {
          serviceName: "Packing sepeda, termasuk dus",
          price: "Mulai Rp50.000",
        },
        {
          serviceName: "Cuci sepeda by @KiiW_wash",
          price: "Mulai Rp50.000",
        },
      ],
      serviceNotes:
        "Rakit sepeda termasuk pemasangan bartape; tidak termasuk rakit dan truing wheelset. " +
        "Packing sudah termasuk dus.",
    },
  ];

  const oddServicePriceDetails: BikeComponentServicePriceDetailsContent[] = servicePriceDetails.filter((priceDetails, index) => (index + 1) % 2 !== 0);
  const evenServicePriceDetails: BikeComponentServicePriceDetailsContent[] = servicePriceDetails.filter((priceDetails, index) => (index + 1) % 2 === 0);

  return (
    <div className="w-full">
      <p className="w-full text-[3.333vw] max-sm:text-[calc(3.333vw*2)] text-center font-manrope font-extrabold text-primary-brand tracking-[calc(-1.2px+0.041vw)] leading-[1.45em] mb-[1.874vw] max-sm:mb-[calc(1.874vw*2)]">
        LAYANAN PER KOMPONEN
      </p>

      <div className="max-sm:hidden w-full flex flex-row gap-x-[2.222vw] mb-[1.666vw]">
        <div className='flex-1 flex flex-col gap-y-[1.944vw]'>
          {oddServicePriceDetails.map((elm, index) => (
            <div key={index} className='rounded-[1.249vw] ring-1 ring-black overflow-clip'>
                <BikeComponentServicePriceDetailsCard cardContent={elm}/>
            </div>
          ))}
        </div>

        <div className='flex-1 flex flex-col gap-y-[1.944vw]'>
          {evenServicePriceDetails.map((elm, index) => (
            <div key={index} className='rounded-[1.249vw] ring-1 ring-black overflow-clip'>
                <BikeComponentServicePriceDetailsCard cardContent={elm}/>
            </div>
          ))}
        </div>
      </div>

      <div className='sm:hidden w-full flex flex-col gap-y-[calc(1.944vw*2)] mb-[calc(1.666vw*2)]'> {/**THS IS A BRUTEFORCE METHOD FOR MOBILE UI, NEED ALTERNATIVE METHOD WITHOUT CONTENT DUPLICATION */}
        {servicePriceDetails.map((elm, index) => (
          <div key={index} className='rounded-[calc(1.249vw*3)] ring-1 ring-black overflow-clip'>
            <BikeComponentServicePriceDetailsCard cardContent={elm}/>
          </div>
        ))}
      </div>

      <div className={'w-full flex flex-row justify-between items-end pt-[1.666vw] ' + 
        'max-sm:pt-[calc(1.666vw*2)] shadow-[inset_0_1px_0_0_#FFFFFF]'}>
        <p className={'w-[46.666vw] text-[1.388vw] max-sm:text-[calc(1.388vw*2)] text-wrap ' + 
          'font-manrope font-extrabold text-white leading-[1.45em]'}>
          Harga bertanda “mulai” mengikuti pekerjaan yang diperlukan. Konfirmasi biaya akhir dan kebutuhan sparepart di workshop.
        </p>

        <a className='block text-[1.388vw] max-sm:text-[calc(1.388vw*2)] font-manrope font-extrabold text-white bg-primary-brand leading-[1.45em] p-[1.041vw] max-sm:p-[calc(1.041vw*2)] rounded-[0.694vw] max-sm:rounded-[calc(0.694vw*2)]'>
          Kunjungi workshop
        </a>
      </div>
    </div>
  );
}

function BikeComponentServicePriceDetailsCard({cardContent}: {cardContent: BikeComponentServicePriceDetailsContent}) {
  const {componentNumber, componentName, componentDescription, serviceAndPrice, serviceNotes} = cardContent;

  const [detailsAreOpen, setDetailsOpen] = useState(false);

  const toggleDetails = () => {
    setDetailsOpen(prev => !prev);
  };

  const transitionDuration: number = 25;

  const cssTransitionDuration = {
    "--transition-duration": transitionDuration.toString() + 'ms',
  } as React.CSSProperties;

  return (
    <div className="service-price-details-container [interpolate-size:allow-keywords]" style={cssTransitionDuration}>
      <div className="title-card-container"> {/**Title card bottom margin doesnt dissapear when width port is small and details are closed, making it have space in bottom */}
        <p className="service-number">{componentNumber}</p>

        <p className="card-title">{componentName}</p>

        <button className='dropdown-btn cursor-pointer' onClick={toggleDetails}>
          <DownArrow />
        </button>
      </div>

      <p className={"component-description overflow-hidden transition-[height] duration-(--transition-duration) ease-linear " + (detailsAreOpen ? 'max-sm:h-fit' : 'max-sm:h-0 max-sm:m-0')}>{componentDescription}</p>

      <div className={"price-detail-list-container " + (detailsAreOpen ? '' : 'max-sm:m-0')}>
        {serviceAndPrice.map(({ serviceName, price }, index) => {
          const cssListTransitionDelay = {
            "--transition-delay": (transitionDuration + (transitionDuration*(index))).toString() + 'ms',
          } as React.CSSProperties;

          return (
            <div 
            key={index} 
            style={cssListTransitionDelay}
            className={"price-detail-container overflow-hidden transition-[height_opacity] delay-(--transition-delay) duration-(--transition-duration) ease-linear " + (detailsAreOpen ? 'max-sm:h-fit max-sm:opacity-100' : 'max-sm:h-0 max-sm:p-0 max-sm:border-0 max-sm:opacity-0')}>
              <p className="service-name">{serviceName}</p>

              <p className="service-price">{price}</p>
            </div>
            )
        })}
      </div>

      <p 
      style={{
        "--transition-delay": (transitionDuration + (transitionDuration * serviceAndPrice.length)).toString() + 'ms',
      } as React.CSSProperties}
      className={"service-notes overflow-hidden transition-[height] delay-(--transition-delay) duration-(--transition-duration) ease-linear " + (detailsAreOpen ? 'max-sm:h-fit' : 'max-sm:h-0 max-sm:m-0')}>
        {serviceNotes}
      </p>
    </div>
  );
}

function DownArrow() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className='w-full aspect-square' viewBox="0 0 640 640">
      <path d="M297.4 470.6C309.9 483.1 330.2 483.1 342.7 470.6L534.7 278.6C547.2 266.1 547.2 245.8 534.7 233.3C522.2 220.8 501.9 220.8 489.4 233.3L320 402.7L150.6 233.4C138.1 220.9 117.8 220.9 105.3 233.4C92.8 245.9 92.8 266.2 105.3 278.7L297.3 470.7z" />
    </svg>
  );
}
"use client"
import ShimmerText from '@/components/kokonutui/shimmer-text';
import { TextLoop } from '@/components/motion-primitives/text-loop';
import { Carousel_002 } from '@/components/ui/skiper-ui/skiper48';
import React, { useState } from 'react'


const SuffelCard = () => {
  const [cIn, setcIn] = useState(0);
  const images = [
    {
      src: "/community/gallery/img1.jpg",
      alt: "Talent Intelligence",
    },
    {
      src: "/community/gallery/img2.jpg",
      alt: "Hire Smart",
    },
    {
      src: "/community/gallery/img3.jpg",
      alt: "Grow Together",
    },
    {
      src: "/community/gallery/img4.jpg",
      alt: "Founder Network",
    },
    {
      src: "/community/gallery/img5.jpg",
      alt: "Tech Community",
    },
    {
      src: "/community/gallery/img6.jpg",
      alt: "Build Impact",
    },
    // ... more images 	
  ];
  return (
    <div
      style={{
        background: "radial-gradient(125% 125% at 50% 10%, #000000 40%, #0d1a36 100%)",
      }}
      className=' w-full flex  pt-10  ' >
      <div className=' w-full grid grid-cols-3 ' >
        <ShimmerText className=' text-7xl' text={images[cIn].alt.split(" ")[0]} />
        <Carousel_002
          className=' '
          cIndex={(i) => { setcIn(i) }}
          images={images}
          showPagination={true}
          showNavigation={true}
          loop={true}
          //autoplay={true}
          spaceBetween={40}
        />

        <ShimmerText className=' text-amber-300 text-7xl' text={images[cIn].alt.split(" ")[1]} />
      </div>


    </div>
  )
}

export default SuffelCard

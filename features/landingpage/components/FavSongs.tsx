import ShimmerText from '@/components/kokonutui/shimmer-text';
import { Carousel_003 } from '@/components/ui/skiper-ui/skiper49';
import React from 'react'

const FavSongs = () => {
  const images = [
    {
      src: "/community/spotlight/sp1.jpg",
      alt: "AI Research",
    },
    {
      src: "/community/spotlight/sp2.jpg",
      alt: "Data Officer",
    },
    {
      src: "/community/spotlight/sp3.jpg",
      alt: "ML Engineering",
    },
    {
      src: "/community/spotlight/sp4.jpg",
      alt: "AI Ethics",
    },
    {
      src: "/community/spotlight/sp5.jpg",
      alt: "Generative AI",
    },
    {
      src: "/community/spotlight/sp6.jpg",
      alt: "MLOps Architect",
    },
    {
      src: "/community/spotlight/sp7.jpg",
      alt: "AI Strategy",
    },
    {
      src: "/community/spotlight/sp8.jpg",
      alt: "Startup Founder",
    },
  ];
  return (
    <div
      style={{
        background: "radial-gradient(125% 125% at 50% 90%, #000000 40%, #0d1a36 100%)",
      }}
      className='   flex justify-center flex-col pt-10  bg-transparent w-full'>
      <ShimmerText className=' p-3 text-6xl' text={'COMMUNITY SPOTLIGHT'} />
      <Carousel_003
        images={images}
        showPagination={true}
        showNavigation={true}
        loop={true}
        autoplay={true}
        spaceBetween={0}
      />

    </div>
  )
}

export default FavSongs

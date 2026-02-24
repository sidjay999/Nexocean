import { Skiper30 } from '@/components/ui/skiper-ui/skiper30'
import React from 'react'

const GridCarousel = () => {
  const image = [
    "/community/gallery/img1.jpg",
    "/community/gallery/img2.jpg",
    "/community/gallery/img3.jpg",
    "/community/gallery/img4.jpg",
    "/community/gallery/img5.jpg",
    "/community/gallery/img6.jpg",
    "/community/gallery/img7.jpg",
    "/community/gallery/img8.jpg",
    "/community/gallery/img9.jpg",
    "/community/gallery/img10.jpg",
    "/community/gallery/img11.jpg",
    "/community/gallery/img12.jpg",
    "/community/gallery/img13.jpg",
  ];
  return (
    <div>
      <Skiper30 img={image} />
    </div>
  )
}

export default GridCarousel

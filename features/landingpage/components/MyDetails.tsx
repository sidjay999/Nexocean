import React from 'react'
import {
  AnimatedNumber_002,
  AnimatedNumber_003,

} from '@/components/ui/skiper-ui/skiper37'
import { div } from 'framer-motion/client'
import { cormorant_garamond, geist, inter, pacifico, playfair_Display, poppins, yatraOne } from '@/lib/fonts'
import { SlidingNumber } from '@/components/motion-primitives/sliding-number'
import CardFlip from '@/components/kokonutui/card-flip'
import ShimmerText from '@/components/kokonutui/shimmer-text'
const MyDetails = () => {
  const data = [
    {
      title: "Active Members",
      subtitle: "Growing every week",
      value: 1200,
      numberIn: 2000,
      emptyRgba: "rgba(255, 99, 132, 0.5)",
      halfRgba: "rgba(255, 99, 132, 0.5)",
      fullRgba: "rgba(255, 99, 132, 0)",
      features: ["AI Talent", "Data Experts", "Founders", "Product Leaders"]
    },
    {
      title: "Hiring Partners",
      subtitle: "Companies hiring from us",
      value: 85,
      numberIn: 100,
      emptyRgba: "rgba(255, 159, 64, 0.5)",
      halfRgba: "rgba(255, 159, 64, 0.5)",
      fullRgba: "rgba(255, 159, 64, 0)",
      features: ["FinTech", "HealthTech", "SaaS", "AI Labs"]

    },
    {
      title: "Verified Profiles",
      subtitle: "Ready to hire",
      value: 5400,
      numberIn: 6000,
      emptyRgba: "rgba(255, 205, 86, 0.5)",
      halfRgba: "rgba(255, 205, 86, 0.5)",
      fullRgba: "rgba(255, 205, 86, 0)",
      features: ["Screened", "Skill Verified", "Domain Tagged"]
    },
    {
      title: "Skill Categories",
      subtitle: "Across industries",
      value: 32,
      numberIn: 50,
      emptyRgba: "rgba(57, 255, 20, 0.9)  ",
      halfRgba: "rgba(57, 255, 20, 0.9)  ",
      fullRgba: "rgba(57, 255, 20, 0)  ",
      features: ["AI", "Backend", "Cloud", "Product"]
    },
    {
      title: "Community Events",
      subtitle: "Online & Offline",
      value: 18,
      numberIn: 30,
      emptyRgba: "rgba(153, 102, 255, 0.5)",
      halfRgba: "rgba(153, 102, 255, 0.5)",
      fullRgba: "rgba(153, 102, 255, 0)",
      features: ["Webinars", "Hackathons", "Founder Talks"]
    }

  ]
  return (
    <div

      style={{
        background: "radial-gradient(125% 125% at 50% 90%, #000000 40%, #0d1a36 100%)",
      }}


      className=' pb-15 pt-10'>
      <div className=" flex justify-center flex-col mt-30 mb-15 ">
        <ShimmerText className='  text-6xl' text={"COMMUNITY STATS"} />
        {/* <ShimmerText className=' text-5xl' text={"THIS YEAR"} /> */}
      </div>
      <div className=' grid grid-cols-3 gap-4'>
        {
          data.map((item, i) => (
            <div className=' text-white flex flex-col items-center  '>

              {/* <h1 className={` ${geist.className} text-center  font-medium text-5xl`}>{item.title}</h1>
               <AnimatedNumber_003  data={item.value} des={item.numberIn} />
               <SlidingNumber value={10000}/> */}
              <CardFlip description={`${item.value}`} title={item.title} key={i} subtitle={item.subtitle} features={item.features} />



            </div>

          ))
        }


      </div>

      {/* <AnimatedNumber_002/> */}
    </div>
  )
}

export default MyDetails

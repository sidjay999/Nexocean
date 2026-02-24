import ShimmerText from "@/components/kokonutui/shimmer-text";
import SocialButton from "@/components/kokonutui/social-button";
import TweetCard from "@/components/kokonutui/tweet-card";
import React from "react";

const XCards = () => {
  return (
    <div
      style={{
        background: "radial-gradient(125% 125% at 50% 100%, #000000 40%, #010133 100%)",
      }}
      className=" flex flex-col ">
      <div className=" flex justify-center mt-30 ">
        <ShimmerText className=' text-6xl' text={"MEMBER VOICES"} />
      </div>
      <div className=" h-[50vh] items-center w-full flex justify-evenly">
        <TweetCard
          authorName={"Priya Sharma"}
          authorHandle={"priyasharma_ai"}
          authorImage={
            "/community/spotlight/sp1.jpg"
          }
          reply={{
            authorName: "Nexocean",
            authorHandle: "nexocean",
            authorImage:
              "/community/logo.jpeg",
            content: "Welcome to the community, Priya! 🌊",
            isVerified: true,
            timestamp: "Mar 14, 2025",
          }}
          content={["Nexocean connected me with my dream role in AI research within 3 weeks. The community here is unlike anything I've experienced — genuine, supportive, and incredibly talented. 🌊"]}
          timestamp={"Mar 14, 2025"}
        />
        <TweetCard
          authorName={"Arjun Mehta"}
          authorHandle={"arjunmehta_founder"}
          reply={{
            authorName: "Nexocean",
            authorHandle: "nexocean",
            authorImage:
              "/community/logo.jpeg",
            content: "This is exactly what we build for. 🚀",
            isVerified: true,
            timestamp: "Jun 22, 2025",
          }}
          authorImage={
            "/community/spotlight/sp8.jpg"
          }
          content={["As a founder, hiring the right AI talent is everything. Nexocean's verified profiles saved us months of sourcing. We hired our entire ML team through here. Highly recommend."]}
          timestamp={"Jun 22, 2025"}
        />
      </div>
      <div className=" p-10 flex justify-center ">
        <SocialButton />
      </div>
    </div>
  );
};

export default XCards;

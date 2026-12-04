import { Metadata } from "next";
import dynamic from "next/dynamic";
import Hero from "@/components/Home/Hero";
import Slider from "@/components/Home/Slider";
import Sectors from "@/components/Home/Sectors";
import Footer from "@/components/Home/Footer";
import ScrollSpyWrapper from "@/components/ScrollSpyWrapper";
import SectionSkeleton from "@/components/ui/SectionSkeleton";
import { getHomePageData } from "@/lib/getHomePageData";

export const revalidate = 1800;

const Subscribe = dynamic(() => import("@/components/Home/Subscribe"), {
  loading: () => <SectionSkeleton minHeight="min-h-[300px]" />,
});
const Testimonials = dynamic(() => import("@/components/Home/Testimonials"), {
  loading: () => <SectionSkeleton minHeight="min-h-[400px]" />,
});
const GetStarted = dynamic(() => import("@/components/Home/GetStarted"), {
  loading: () => <SectionSkeleton minHeight="min-h-[200px]" />,
});
const GetInTouch = dynamic(() => import("@/components/Home/GetInTouch"), {
  loading: () => <SectionSkeleton minHeight="min-h-[500px]" />,
});

export const metadata: Metadata = {
  title: "The i-Capital Africa Institute",
};

const sectionIds = ["news", "sectors", "contact"];

const HomePage = async () => {
  const data = await getHomePageData();

  return (
    <ScrollSpyWrapper sectionIds={sectionIds}>
      <div>
        <div id="news">
          <Hero heroData={data.hero} newsData={data.news} />
        </div>
        <Slider sliderData={data.slider} />
        <div id="sectors" className="scroll-mt-20">
          <Sectors sectorsData={data.sectors} />
        </div>
        <Subscribe subscribeData={data.subscribe} />
        <Testimonials testimonialsData={data.testimonials} />
        <GetStarted getStartedData={data.getStarted} />
        <div id="contact" className="scroll-mt-20">
          <GetInTouch />
        </div>
        <Footer />
      </div>
    </ScrollSpyWrapper>
  );
};

export default HomePage;

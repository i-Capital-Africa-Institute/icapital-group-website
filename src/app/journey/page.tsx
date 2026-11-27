import { Metadata } from "next";
import Header from "@/components/Home/Header";
import Journey from "@/components/Home/Journey";
import Footer from "@/components/Home/Footer";
import { getHomePageData } from "@/lib/getHomePageData";

export const revalidate = 1800;

export const metadata: Metadata = {
  title: "Our Journey | i-Capital Africa Group",
  description: "Explore the milestones and growth story of the i-Capital Africa Institute.",
  alternates: { canonical: `https://${process.env.NEXT_PUBLIC_DOMAIN}/journey` },
};

const JourneyPage = async () => {
  const data = await getHomePageData();
  return (
    <>
      <div className="relative">
        <div className="absolute left-0 top-0 z-[100] w-full bg-[#061C3D]">
          <Header iconColor="text-white" />
        </div>
        <div className="h-20 bg-[#061C3D]" />
      </div>
      <main>
        <Journey journeyData={data.journey} />
      </main>
      <Footer />
    </>
  );
};

export default JourneyPage;

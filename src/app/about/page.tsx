import { Metadata } from "next";
import Header from "@/components/Home/Header";
import AboutUs from "@/components/Home/AboutUs";
import Features from "@/components/Home/Features";
import MissionVisionValues from "@/components/Home/MissionVisionValues";
import Footer from "@/components/Home/Footer";
import { getHomePageData } from "@/lib/getHomePageData";

export const revalidate = 1800;

export const metadata: Metadata = {
  title: "About Us | i-Capital Africa Group",
  description:
    "Learn about the i-Capital Africa Institute — a leading business consulting and services company — and discover what makes our approach unique.",
  alternates: {
    canonical: `https://${process.env.NEXT_PUBLIC_DOMAIN}/about`,
  },
  openGraph: {
    title: "About Us | i-Capital Africa Group",
    description:
      "Learn about the i-Capital Africa Institute — a leading business consulting and services company — and discover what makes our approach unique.",
    url: `https://${process.env.NEXT_PUBLIC_DOMAIN}/about`,
  },
};

const AboutPage = async () => {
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
        <AboutUs aboutUsData={data.aboutUs} />
        <Features featuresData={data.features} />
        {/* Foundation section uses fallback data until production CMS is updated */}
        <MissionVisionValues foundationData={null} />
      </main>

      <Footer />
    </>
  );
};

export default AboutPage;

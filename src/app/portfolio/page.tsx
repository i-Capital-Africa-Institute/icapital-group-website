import { Metadata } from "next";
import Header from "@/components/Home/Header";
import Portfolio from "@/components/Home/Portfolio";
import Footer from "@/components/Home/Footer";
import { getHomePageData } from "@/lib/getHomePageData";

export const revalidate = 1800;

export const metadata: Metadata = {
  title: "Portfolio | i-Capital Africa Group",
  description: "Explore our portfolio of consulting, training, and technology projects across Africa.",
  alternates: { canonical: `https://${process.env.NEXT_PUBLIC_DOMAIN}/portfolio` },
};

const PortfolioPage = async () => {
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
        <Portfolio portfolioData={data.portfolio} />
      </main>
      <Footer />
    </>
  );
};

export default PortfolioPage;

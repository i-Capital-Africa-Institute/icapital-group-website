"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Tag from "@/ui/Tag";
import { getStrapiImageUrl } from "@/utils/getStrapiImageUrl";

interface CoreValueItem {
  title: string;
  description: string;
  icon?: { url: string; width: number; height: number };
}

interface MissionVisionValuesProps {
  foundationData: any;
}

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.55,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

interface CardProps {
  id: string;
  index: number;
  icon?: { url: string; width: number; height: number } | null;
  title: string;
  description: string;
  accentColor: string;
  children?: React.ReactNode;
}

const FoundationCard = ({
  id,
  index,
  icon,
  title,
  description,
  accentColor,
  children,
}: CardProps) => (
  <motion.div
    id={id}
    custom={index}
    variants={cardVariants}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-60px" }}
    className="group flex flex-col rounded-[2rem] border border-slate-100 bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-orange-100 hover:shadow-[0_30px_60px_-12px_rgba(247,128,25,0.1)] lg:p-10"
  >
    {/* Top accent bar */}
    <div
      className="mb-8 h-1 w-12 rounded-full transition-all duration-500 group-hover:w-24"
      style={{ backgroundColor: accentColor }}
    />

    {/* Icon */}
    {icon?.url ? (
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 transition-colors duration-300 group-hover:bg-orange-100">
        <Image
          src={getStrapiImageUrl(icon.url)}
          alt={title}
          width={icon.width || 40}
          height={icon.height || 40}
          className="h-10 w-10 object-contain"
        />
      </div>
    ) : (
      <div
        className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl"
        style={{ backgroundColor: `${accentColor}18` }}
      >
        <span className="text-2xl font-black" style={{ color: accentColor }}>
          {title.charAt(0)}
        </span>
      </div>
    )}

    {/* Title */}
    <h3 className="mb-4 text-2xl font-black tracking-tight text-[#061C3D] transition-colors duration-300 group-hover:text-orange-500">
      {title}
    </h3>

    {/* Description */}
    <p className="flex-1 text-base leading-relaxed text-slate-500 md:text-lg">
      {description}
    </p>

    {/* Optional extra content (core value items) */}
    {children && <div className="mt-6">{children}</div>}
  </motion.div>
);

const FALLBACK_DATA = {
  sectionHeading: "Our Foundation",
  missionTitle: "Mission",
  missionDescription:
    "To strengthen the capability of institutions and individuals across Africa by delivering world-class consulting, training, and technology solutions that drive measurable transformation.",
  missionIcon: null,
  visionTitle: "Vision",
  visionDescription:
    "To be Africa's most trusted partner in institutional excellence — a catalyst that connects local ambition with global best practices.",
  visionIcon: null,
  coreValuesTitle: "Core Values",
  coreValuesDescription:
    "The principles that guide every engagement, every team member, and every result we deliver.",
  coreValuesIcon: null,
  coreValueItems: [
    { title: "Integrity", description: "We do what we say, always." },
    {
      title: "Excellence",
      description: "We set and exceed the highest standards.",
    },
    {
      title: "Impact",
      description: "Every project must leave lasting change.",
    },
    {
      title: "Collaboration",
      description: "We succeed together with our clients.",
    },
  ],
};

const MissionVisionValues = ({ foundationData }: MissionVisionValuesProps) => {
  const raw = foundationData?.home?.foundationSection;
  // Use Strapi data if available, otherwise fall back to placeholders
  const section = raw ?? FALLBACK_DATA;

  const coreValueItems: CoreValueItem[] = section.coreValueItems || [];

  const cards = [
    {
      id: "mission",
      title: section.missionTitle || "Mission",
      description: section.missionDescription || "",
      icon: section.missionIcon || null,
      accentColor: "#F97316", // orange-500
    },
    {
      id: "vision",
      title: section.visionTitle || "Vision",
      description: section.visionDescription || "",
      icon: section.visionIcon || null,
      accentColor: "#061C3D", // brand navy
    },
    {
      id: "core-values",
      title: section.coreValuesTitle || "Core Values",
      description: section.coreValuesDescription || "",
      icon: section.coreValuesIcon || null,
      accentColor: "#1D4ED8", // blue-700
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 px-4 py-16 sm:px-6 md:px-8 md:py-24 lg:px-12 lg:py-32">
      {/* Decorative blobs */}
      <div className="bg-orange-400/8 pointer-events-none absolute -left-32 top-16 h-80 w-80 rounded-full blur-3xl" />
      <div className="bg-blue-400/8 pointer-events-none absolute -right-32 bottom-16 h-80 w-80 rounded-full blur-3xl" />

      <div className="container relative z-10 mx-auto max-w-7xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 text-center sm:mb-16 md:mb-20"
        >
          <div className="mb-6 flex justify-center">
            <Tag
              title="Who We Are"
              titleColor="text-orange-500"
              bgColor="bg-orange-500/10"
            />
          </div>
          <h2 className="text-3xl font-black tracking-tight text-[#061C3D] sm:text-4xl md:text-5xl lg:text-6xl">
            <span className="bg-gradient-to-r from-[#061C3D] via-blue-800 to-[#061C3D] bg-clip-text text-transparent">
              {section.sectionHeading || "Our Foundation"}
            </span>
          </h2>
        </motion.div>

        {/* Cards — 1 col mobile, 3 col desktop */}
        <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3">
          {cards.map((card, index) => (
            <FoundationCard
              key={card.id}
              id={card.id}
              index={index}
              icon={card.icon}
              title={card.title}
              description={card.description}
              accentColor={card.accentColor}
            >
              {/* Render individual core value items inside the Core Values card */}
              {card.id === "core-values" && coreValueItems.length > 0 && (
                <ul className="mt-2 space-y-3">
                  {coreValueItems.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-blue-700" />
                      <div>
                        <span className="font-bold text-[#061C3D]">
                          {item.title}
                        </span>
                        {item.description && (
                          <span className="ml-1 text-slate-500">
                            — {item.description}
                          </span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </FoundationCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MissionVisionValues;

import { notFound } from "next/navigation";
import { verticals } from "@/data/verticals";
import { Metadata } from "next";
import ClubNav from "@/components/ClubNav";
import ClubHero from "@/components/ClubHero";
import ClubAbout from "@/components/ClubAbout";
import ClubDomains from "@/components/ClubDomains";
import ClubTeam from "@/components/ClubTeam";
import ClubTimeline from "@/components/ClubTimeline";
import ClubAchievements from "@/components/ClubAchievements";
import ClubMembers from "@/components/ClubMembers";
import ClubEvents from "@/components/ClubEvents";
import ClubGallery from "@/components/ClubGallery";
import ClubCTA from "@/components/ClubCTA";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return verticals.map((v) => ({ slug: v.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const v = verticals.find((c) => c.id === slug);
  if (!v) return { title: "Not Found" };
  return {
    title: `${v.name} | KIET Innovation Centre`,
    description: v.about,
  };
}

export default async function CenterPage({ params }: Props) {
  const { slug } = await params;
  const vertical = verticals.find((v) => v.id === slug);
  if (!vertical) notFound();

  return (
    <>
      <ClubHero vertical={vertical} />
      <ClubNav vertical={vertical} />
      <ClubAbout vertical={vertical} />
      <ClubDomains vertical={vertical} />
      <ClubTeam vertical={vertical} />
      <ClubTimeline vertical={vertical} />
      <ClubAchievements vertical={vertical} />
      <ClubMembers vertical={vertical} />
      <ClubEvents vertical={vertical} />
      <ClubGallery vertical={vertical} />
      <ClubCTA vertical={vertical} />
    </>
  );
}

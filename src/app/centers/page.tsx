import { Metadata } from "next";
import { verticals } from "@/data/verticals";
import ClubCard from "@/components/ClubCard";

export const metadata: Metadata = {
  title: "All Centers | KIET Innovation Centre",
  description: "Explore all 6 innovation verticals under KIET Innovation Centre.",
};

export default function CentersPage() {
  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Innovation Verticals
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Explore the six specialized domains under KIET Innovation Centre,
            each empowering students with unique skills and opportunities.
          </p>
          <div className="w-20 h-0.5 bg-gray-300 rounded-full mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {verticals.map((v) => (
            <ClubCard key={v.id} vertical={v} />
          ))}
        </div>
      </div>
    </div>
  );
}

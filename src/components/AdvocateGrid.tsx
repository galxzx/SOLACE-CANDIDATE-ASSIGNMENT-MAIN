"use client";

import AdvocateCard from "@/components/AdvocateCard";

interface Advocate {
  firstName: string;
  lastName: string;
  city: string;
  degree: string;
  specialties: string[];
  yearsOfExperience: number;
  phoneNumber: number;
}

interface AdvocateGridProps {
  advocates: Advocate[];
}

export default function AdvocateGrid({ advocates }: AdvocateGridProps) {
  if (advocates.length === 0) {
    return (
      <p className="text-center text-gray-500">No advocates found.</p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {advocates.map((advocate, index) => (
        <AdvocateCard key={index} advocateData={advocate} />
      ))}
    </div>
  );
}

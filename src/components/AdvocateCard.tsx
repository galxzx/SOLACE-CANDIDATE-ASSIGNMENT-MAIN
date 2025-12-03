"use client";

interface AdvocateData {
  firstName: string;
  lastName: string;
  city: string;
  degree: string;
  specialties: string[];
  yearsOfExperience: number;
  phoneNumber: number;
}

interface AdvocateCardProps {
  advocateData: AdvocateData;
}

export default function AdvocateCard({ advocateData }: AdvocateCardProps) {
  const {
    firstName,
    lastName,
    city,
    degree,
    specialties,
    yearsOfExperience,
    phoneNumber,
  } = advocateData;

  const formatPhoneNumber = (phone: number): string => {
    const phoneStr = phone.toString().padStart(10, "0");
    return `(${phoneStr.slice(0, 3)}) ${phoneStr.slice(3, 6)}-${phoneStr.slice(6)}`;
  };

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
      <div className="mb-4 border-b border-gray-100 pb-4">
        <h3 className="text-xl font-semibold text-gray-900">
          {firstName} {lastName}
        </h3>
        <p className="text-sm text-gray-500">{degree}</p>
      </div>

      <dl className="space-y-3">
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">
            Location
          </dt>
          <dd className="mt-1 text-sm text-gray-900">{city}</dd>
        </div>

        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">
            Experience
          </dt>
          <dd className="mt-1 text-sm text-gray-900">
            {yearsOfExperience} {yearsOfExperience === 1 ? "year" : "years"}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">
            Phone
          </dt>
          <dd className="mt-1 text-sm text-gray-900">
            {formatPhoneNumber(phoneNumber)}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">
            Specialties
          </dt>
          <dd className="mt-2 flex flex-wrap gap-2">
            {specialties.map((specialty, index) => (
              <span
                key={index}
                className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700"
              >
                {specialty}
              </span>
            ))}
          </dd>
        </div>
      </dl>
    </div>
  );
}

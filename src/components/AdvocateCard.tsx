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
    <article className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-lg ring-1 ring-gray-100 transition-all hover:shadow-xl">
      {/* Accent bar */}
      <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-solace-primary to-solace-accent" />

      {/* Header */}
      <div className="mb-5 flex items-start justify-between">
        <div>
          <h3 className="text-xl font-semibold text-gray-900">
            {firstName} {lastName}
          </h3>
          <p className="mt-1 text-sm font-medium text-solace-accent">{degree}</p>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-solace-lighter">
          <svg
            className="h-6 w-6 text-solace-primary"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
        </div>
      </div>

      {/* Details */}
      <dl className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100">
            <svg
              className="h-4 w-4 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </div>
          <div>
            <dt className="sr-only">Location</dt>
            <dd className="text-sm text-gray-900">{city}</dd>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100">
            <svg
              className="h-4 w-4 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div>
            <dt className="sr-only">Experience</dt>
            <dd className="text-sm text-gray-900">
              {yearsOfExperience} {yearsOfExperience === 1 ? "year" : "years"} experience
            </dd>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100">
            <svg
              className="h-4 w-4 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
          </div>
          <div>
            <dt className="sr-only">Phone</dt>
            <dd className="text-sm text-gray-900">{formatPhoneNumber(phoneNumber)}</dd>
          </div>
        </div>
      </dl>

      {/* Specialties */}
      <div className="mt-5 border-t border-gray-100 pt-5">
        <dt className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
          Specialties
        </dt>
        <dd className="flex flex-wrap gap-2">
          {specialties.map((specialty, index) => (
            <span
              key={index}
              className="inline-flex rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700"
            >
              {specialty}
            </span>
          ))}
        </dd>
      </div>
    </article>
  );
}

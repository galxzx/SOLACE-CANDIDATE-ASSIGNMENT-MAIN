import { eq, sql, or, ilike, inArray, and } from "drizzle-orm";
import { NextRequest } from "next/server";
import db from "../../../db";
import {
  advocates,
  specialties,
  advocateSpecialties,
} from "../../../db/schema";

const advocateFields = {
  id: advocates.id,
  firstName: advocates.firstName,
  lastName: advocates.lastName,
  city: advocates.city,
  degree: advocates.degree,
  yearsOfExperience: advocates.yearsOfExperience,
  phoneNumber: advocates.phoneNumber,
  createdAt: advocates.createdAt,
  specialties: sql<string[]>`coalesce(array_agg(${specialties.specialty}) filter (where ${specialties.specialty} is not null), '{}')`,
};

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const search = searchParams.get("search")?.trim();
  const specialtyFilters = searchParams.getAll("specialty");

  const conditions = [];

  // Build search conditions
  if (search) {
    const searchPattern = `%${search}%`;

    // Subquery for advocates with matching specialties (for text search)
    const advocatesWithMatchingSpecialties = db
      .selectDistinct({ advocateId: advocateSpecialties.advocateId })
      .from(advocateSpecialties)
      .innerJoin(specialties, eq(advocateSpecialties.specialtyId, specialties.id))
      .where(ilike(specialties.specialty, searchPattern));

    conditions.push(
      or(
        ilike(advocates.firstName, searchPattern),
        ilike(advocates.lastName, searchPattern),
        ilike(advocates.city, searchPattern),
        ilike(advocates.degree, searchPattern),
        sql`${advocates.yearsOfExperience}::text ilike ${searchPattern}`,
        inArray(advocates.id, advocatesWithMatchingSpecialties)
      )
    );
  }

  // Build specialty filter conditions
  if (specialtyFilters.length > 0) {
    // Find advocates that have ANY of the selected specialties
    const advocatesWithSelectedSpecialties = db
      .selectDistinct({ advocateId: advocateSpecialties.advocateId })
      .from(advocateSpecialties)
      .innerJoin(specialties, eq(advocateSpecialties.specialtyId, specialties.id))
      .where(inArray(specialties.specialty, specialtyFilters));

    conditions.push(inArray(advocates.id, advocatesWithSelectedSpecialties));
  }

  // Build and execute query
  const baseQuery = db
    .select(advocateFields)
    .from(advocates)
    .leftJoin(advocateSpecialties, eq(advocates.id, advocateSpecialties.advocateId))
    .leftJoin(specialties, eq(advocateSpecialties.specialtyId, specialties.id));

  let data;
  if (conditions.length > 0) {
    data = await baseQuery
      .where(and(...conditions))
      .groupBy(advocates.id);
  } else {
    data = await baseQuery.groupBy(advocates.id);
  }

  return Response.json({ data });
}

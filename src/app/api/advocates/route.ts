import { eq, sql, or, ilike, inArray, and, count } from "drizzle-orm";
import { NextRequest } from "next/server";
import { z } from "zod";
import db from "../../../db";
import {
  advocates,
  specialties,
  advocateSpecialties,
} from "../../../db/schema";

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 9;
const MAX_SEARCH_LENGTH = 100;
const MAX_LIMIT = 50;

// Input validation schema
const querySchema = z.object({
  search: z.string().max(MAX_SEARCH_LENGTH).optional(),
  page: z.coerce.number().int().min(1).default(DEFAULT_PAGE),
  limit: z.coerce.number().int().min(1).max(MAX_LIMIT).default(DEFAULT_LIMIT),
});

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
  try {
    const searchParams = request.nextUrl.searchParams;

    // Validate query parameters
    const validationResult = querySchema.safeParse({
      search: searchParams.get("search")?.trim() || undefined,
      page: searchParams.get("page") || DEFAULT_PAGE,
      limit: searchParams.get("limit") || DEFAULT_LIMIT,
    });

    if (!validationResult.success) {
      return Response.json(
        {
          error: "Invalid query parameters",
          details: validationResult.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { search, page, limit } = validationResult.data;
    const specialtyFilters = searchParams.getAll("specialty").filter(s => s.trim().length > 0);
    const offset = (page - 1) * limit;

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

    // Build base query for data
    const baseQuery = db
      .select(advocateFields)
      .from(advocates)
      .leftJoin(advocateSpecialties, eq(advocates.id, advocateSpecialties.advocateId))
      .leftJoin(specialties, eq(advocateSpecialties.specialtyId, specialties.id));

    // Build count query
    const countQuery = db
      .select({ count: count() })
      .from(advocates);

    let data;
    let totalCount;

    if (conditions.length > 0) {
      const whereClause = and(...conditions);

      data = await baseQuery
        .where(whereClause)
        .groupBy(advocates.id)
        .limit(limit)
        .offset(offset);

      const countResult = await countQuery.where(whereClause);
      totalCount = countResult[0]?.count || 0;
    } else {
      data = await baseQuery
        .groupBy(advocates.id)
        .limit(limit)
        .offset(offset);

      const countResult = await countQuery;
      totalCount = countResult[0]?.count || 0;
    }

    const totalPages = Math.ceil(totalCount / limit);

    return Response.json({
      data,
      pagination: {
        page,
        limit,
        total: totalCount,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    });
  } catch (error) {
    console.error("Database error:", error);
    return Response.json(
      { error: "Failed to fetch advocates" },
      { status: 500 }
    );
  }
}

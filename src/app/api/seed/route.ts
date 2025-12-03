import { NextRequest } from "next/server";
import db from "../../../db";
import {
  advocates,
  specialties,
  advocateSpecialties,
} from "../../../db/schema";
import { advocateData, specialtyNames } from "../../../db/seed/advocates";

const getRandomSpecialtyIds = (totalSpecialties: number): number[] => {
  const count = Math.floor(Math.random() * 5) + 1; // 1-5 specialties per advocate
  const ids = new Set<number>();
  while (ids.size < count) {
    ids.add(Math.floor(Math.random() * totalSpecialties) + 1);
  }
  return Array.from(ids);
};

export async function POST(request: NextRequest) {
  // Disable in production
  if (process.env.NODE_ENV === "production") {
    return Response.json(
      { error: "Seed endpoint is disabled in production" },
      { status: 403 }
    );
  }

  // Optional: Require API key for additional security
  const apiKey = request.headers.get("x-api-key");
  if (process.env.SEED_API_KEY && apiKey !== process.env.SEED_API_KEY) {
    return Response.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    // Clear existing data (order matters due to foreign key constraints)
    await db.delete(advocateSpecialties);
    await db.delete(advocates);
    await db.delete(specialties);

    // Insert specialties
    const insertedSpecialties = await db
      .insert(specialties)
      .values(specialtyNames.map((name) => ({ specialty: name })))
      .returning();

    // Insert advocates
    const insertedAdvocates = await db
      .insert(advocates)
      .values(advocateData)
      .returning();

    // Create advocate-specialty associations
    const advocateSpecialtyData = insertedAdvocates.flatMap(
      (advocate: { id: number }) => {
        const specialtyIds = getRandomSpecialtyIds(insertedSpecialties.length);
        return specialtyIds.map((specialtyId) => ({
          advocateId: advocate.id,
          specialtyId,
        }));
      }
    );

    await db.insert(advocateSpecialties).values(advocateSpecialtyData);

    return Response.json({
      success: true,
      advocates: insertedAdvocates.length,
      specialties: insertedSpecialties.length,
      associations: advocateSpecialtyData.length,
    });
  } catch (error) {
    console.error("Seed error:", error);
    return Response.json(
      { error: "Failed to seed database" },
      { status: 500 }
    );
  }
}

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

export async function POST() {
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
  const advocateSpecialtyData = insertedAdvocates.flatMap((advocate: { id: number }) => {
    const specialtyIds = getRandomSpecialtyIds(insertedSpecialties.length);
    return specialtyIds.map((specialtyId) => ({
      advocateId: advocate.id,
      specialtyId,
    }));
  });

  await db.insert(advocateSpecialties).values(advocateSpecialtyData);

  return Response.json({
    advocates: insertedAdvocates,
    specialties: insertedSpecialties,
    associations: advocateSpecialtyData.length,
  });
}

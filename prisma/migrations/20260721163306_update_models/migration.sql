/*
  Warnings:

  - You are about to drop the column `createdAt` on the `Costume` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Costume" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "price" INTEGER NOT NULL,
    "image" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "available" BOOLEAN NOT NULL DEFAULT true
);
INSERT INTO "new_Costume" ("available", "category", "description", "id", "image", "name", "price") SELECT "available", "category", "description", "id", "image", "name", "price" FROM "Costume";
DROP TABLE "Costume";
ALTER TABLE "new_Costume" RENAME TO "Costume";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

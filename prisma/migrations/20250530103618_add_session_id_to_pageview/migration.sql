/*
  Warnings:

  - Added the required column `sessionId` to the `PageView` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_PageView" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "timestamp" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "path" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "sessionId" TEXT NOT NULL,
    "userAgent" TEXT NOT NULL
);
INSERT INTO "new_PageView" ("id", "path", "timestamp", "userAgent", "userId") SELECT "id", "path", "timestamp", "userAgent", "userId" FROM "PageView";
DROP TABLE "PageView";
ALTER TABLE "new_PageView" RENAME TO "PageView";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateTable
CREATE TABLE "SearchQuery" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "timestamp" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "query" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "resultsCount" INTEGER NOT NULL,
    "hitsCount" INTEGER NOT NULL
);

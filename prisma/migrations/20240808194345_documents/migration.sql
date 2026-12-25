-- CreateTable
CREATE TABLE "Documents" (
    "id" INTEGER NOT NULL,
    "filename" TEXT NOT NULL,
    "file_path" TEXT NOT NULL,
    "patient_name" TEXT,
    "upload_date" DATE NOT NULL,
    "date_of_birth" DATE,
    "createdAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Documents_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Documents_file_path_key" ON "Documents"("file_path");

import prisma from "../../../../../lib/prisma";
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const SUPABASE_BUCKET_NAME = "pdfs";

export async function GET(
  request: Request,
  { params }: { params: { documentId: string } }
) {
  if (!params.documentId) {
    return NextResponse.json(
      { error: "Filename is required" },
      { status: 400 }
    );
  }

  const document = await prisma.documents.findUnique({
    where: {
      id: +params.documentId,
    },
    select: {
      file_path: true,
    },
  });

  if (!document) {
    return NextResponse.json(
      { error: "documentId not found" },
      { status: 404 }
    );
  }

  const supabase = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_ANON_KEY!
  );

  const expiresIn = 60 * 60 * 24 * 7; // 1 week in seconds

  // Get the url for the pdf (expires in 1 week)
  const { data: pdfUrl, error: pdfUrlError } = await supabase.storage
    .from(SUPABASE_BUCKET_NAME)
    .createSignedUrl(document.file_path, expiresIn);

  if (pdfUrlError || !pdfUrl) {
    console.log("Error retrieving url for pdf:", pdfUrlError);
  }

  return NextResponse.json({ url: pdfUrl?.signedUrl! }, { status: 200 });
}

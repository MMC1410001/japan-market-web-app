"use client";

import React from "react";
import { useDownloadPDF } from "../hooks/use-download-pdf";
import { Button } from "@mantine/core";

export function DownloadButton({
  documentId,
}: {
  documentId: number;
}) {
  const { data, refetch, isFetching, isError } = useDownloadPDF({
    documentId,
  });

  async function generateDownloadLink() {
    if (!data) {
      const { data: fetchedData } = await refetch();
      if (fetchedData) {
        window.open(fetchedData, "_blank")!.focus();
      }
    } else {
      window.open(data, "_blank")!.focus();
    }
  }

  return (
    <div>
      <Button
        onClick={async () => await generateDownloadLink()}
        disabled={isFetching}
      >
        {isFetching ? "Generating link..." : "View PDF"}
      </Button>
      {isError && <p>Error viewing the PDF. Please try again.</p>}
    </div>
  );
}

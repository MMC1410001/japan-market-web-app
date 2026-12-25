"use client";

import React from "react";
import { Container, Title } from "@mantine/core";
import { DownloadButton } from "./DownloadPdfButton";

export type DocumentProps = {
  id: number;
  patient_name: string | null;
  upload_date: Date;
};

export function DocumentSummary({ document }: { document: DocumentProps }) {
  const patientName = document.patient_name ?? "Unknown Patient Name";

  return (
    <Container
      size="50rem"
      mt={"xs"}
      bg={"var(--mantine-color-blue-light)"}
      py="sm"
    >
      <Title order={2}>{patientName}</Title>
      <small>Upload Date: {document.upload_date.toDateString()}</small>
      <DownloadButton documentId={document.id} />
    </Container>
  );
}

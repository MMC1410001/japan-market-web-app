"use client";

import { Autocomplete } from "@mantine/core";
import { useState } from "react";
import { DocumentSummary } from "../components/DocumentSummary";

export function ClientPage({
  documents,
}: {
  documents: {
    patient_name: string | null;
    id: number;
    upload_date: Date;
  }[];
}) {
  const [searchString, setSearchString] = useState("");

  // TODO: the patient search is on FE right now, move to BE
  const filteredDocuments =
    searchString === ""
      ? documents
      : documents.filter((document) =>
          document.patient_name
            ?.toLowerCase()
            .includes(searchString.toLowerCase())
        );

  return (
    <>
      <Autocomplete
        label="Search for a patient"
        value={searchString}
        onChange={setSearchString}
      />
      {filteredDocuments.map((document) => (
        <div key={document.id} className="post">
          <DocumentSummary document={document} />
        </div>
      ))}
    </>
  );
}

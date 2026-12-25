import { useQuery } from "@tanstack/react-query";

// Define a function to fetch the PDF
async function fetchPDF({
  documentId,
}: {
  documentId: number;
}) {
  const response = await fetch(`/api/document/${documentId}/download`);

  const responseJson = await response.json();
  return responseJson.url as string;
}

// Create a custom hook to use the React Query
export function useDownloadPDF({
  documentId,
}: {
  documentId: number;
}) {
  return useQuery({
    queryKey: ["downloadPDF", documentId],
    queryFn: () => fetchPDF({ documentId }),
    enabled: false, // Disable the query initially, triggered by pressing
  });
}

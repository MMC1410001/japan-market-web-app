import React from "react";
import prisma from "../lib/prisma";
import { Navbar } from "../components/Navbar/Navbar";
import { getServerSession } from "next-auth";
import { authOptions } from "./api/auth/[...nextauth]/authOptions";
import { Container } from "@mantine/core";
import { ClientPage } from "./ClientPage";

async function getStuff() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return { data: [], session };
  }

  const user = await prisma.user.findUnique({
    where: {
      email: session.user?.email ?? "",
    },
    select: {
      id: true,
      userType: true,
    },
  });

  // NOTE: users by default are not admins. You can toggle the db field
  // to give permission for the user to see documents
  if (!user || user.userType !== "ADMIN") {
    return { data: [], session };
  }

  const documents = await prisma.documents.findMany({
    select: {
      id: true,
      file_path: true,
      patient_name: true,
      upload_date: true,
    },
    orderBy: {
      upload_date: "desc",
    },
  });

  return { data: documents, session };
}

export default async function Index() {
  const { data: documents, session } = await getStuff();

  if (!session) {
    return (
      <>
        <Navbar>
          <Container>
            <h1>Welcome</h1>
            <main>Please sign in or register as a user</main>
          </Container>
        </Navbar>
      </>
    );
  }

  return (
    <>
      <Navbar>
        <Container>
          <h1>All Documents</h1>
          <main>
            {documents.length === 0 ? (
              <>
                There are no documents you are able to see. Please contact
                Project Liason for support.
              </>
            ) : (
              <>
                <ClientPage documents={documents} />
              </>
            )}
          </main>
        </Container>
      </Navbar>
    </>
  );
}

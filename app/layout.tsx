import "@mantine/core/styles.css";
import React from "react";
import { MantineProvider, ColorSchemeScript } from "@mantine/core";
import { theme } from "../theme";
import { NextAuthProvider } from "./NextAuthProvider";
import { ReactQueryClient } from "./ReactQueryClient";

export const metadata = {
  title: "Kosrae Health Records",
  description: "Welcome to Kosrae Health Records",
};

export default function RootLayout({ children }: { children: any }) {
  return (
    <html lang="en">
      <head>
        <ColorSchemeScript />
        <link rel="shortcut icon" href="/favicon.svg" />
        <meta
          name="viewport"
          content="minimum-scale=1, initial-scale=1, width=device-width, user-scalable=no"
        />
      </head>
      <body>
        <NextAuthProvider>
          <ReactQueryClient>
            <MantineProvider theme={theme}>{children}</MantineProvider>
          </ReactQueryClient>
        </NextAuthProvider>
      </body>
    </html>
  );
}

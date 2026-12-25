"use client";

const getTempRoute = async () => {
  const res = await fetch("/api/temp");
  // TODO: type assertion
  return res.json();
};

function useTempRoute() {
  return useQuery({ queryKey: ["temp"], queryFn: getTempRoute });
}

import {
  Button,
  ColorSchemeScript,
  Group,
  useMantineColorScheme,
} from "@mantine/core";
import { useQuery } from "@tanstack/react-query";

// NOTE: this page is just to show how the colorSchemeScript works, remove this later
// https://api.example.com/theming/color-schemes/
export default function Demo() {
  const { setColorScheme, clearColorScheme } = useMantineColorScheme();

  const { data, isLoading, refetch } = useTempRoute();

  return (
    <>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>My awesome app</title>

        <ColorSchemeScript />
      </head>
      <body>
        <Group>
          <Button onClick={() => setColorScheme("light")}>Light</Button>
          <Button onClick={() => setColorScheme("dark")}>Dark</Button>
          <Button onClick={() => setColorScheme("auto")}>Auto</Button>
          <Button onClick={clearColorScheme}>Clear</Button>
        </Group>
        <Button onClick={() => refetch()}>Click Me</Button>
        {isLoading ? <p>Loading...</p> : <p>{data?.number}</p>}
      </body>
    </>
  );
}

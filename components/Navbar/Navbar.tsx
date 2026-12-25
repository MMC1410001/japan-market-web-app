"use client";

import { AppShell, Burger, Group, UnstyledButton } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import classes from "./MobileNavbar.module.css";
import { signOut, useSession } from "next-auth/react";

export function Navbar({ children }: { children: React.ReactNode }) {
  const [opened, { toggle }] = useDisclosure();
  const { data: session, status } = useSession();

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{
        width: 300,
        breakpoint: "sm",
        collapsed: { desktop: true, mobile: !opened },
      }}
      padding="md"
    >
      <AppShell.Header>
        <Group h="100%" px="md">
          <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
          <Group justify="space-between" style={{ flex: 1 }}>
            <UnstyledButton
              className={classes.control}
              component={"a"}
              href="/"
            >
              Kosrae Health Documents
            </UnstyledButton>
            <Group ml="xl" gap={0} visibleFrom="sm">
              {status === "loading" ? (
                <></>
              ) : (
                <>
                  {session && (
                    <UnstyledButton
                      className={classes.control}
                      onClick={() => signOut()}
                    >
                      Sign Out
                    </UnstyledButton>
                  )}
                  {!session && (
                    <>
                      <UnstyledButton
                        className={classes.control}
                        component={"a"}
                        href="/register"
                      >
                        Register
                      </UnstyledButton>
                      <UnstyledButton
                        className={classes.control}
                        component={"a"}
                        href="api/auth/signin"
                      >
                        Sign In
                      </UnstyledButton>
                    </>
                  )}
                </>
              )}
            </Group>
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar py="md" px={4}>
        <UnstyledButton className={classes.control} component={"a"} href="/">
          Kosrae Health Documents
        </UnstyledButton>
        {status === "loading" ? (
          // TODO: add loading state
          <></>
        ) : (
          <>
            {session && (
              <UnstyledButton
                className={classes.control}
                onClick={() => signOut()}
              >
                Sign Out
              </UnstyledButton>
            )}
            {!session && (
              <>
                <UnstyledButton
                  className={classes.control}
                  component={"a"}
                  href="/register"
                >
                  Register
                </UnstyledButton>
                <UnstyledButton
                  className={classes.control}
                  component={"a"}
                  href="api/auth/signin"
                >
                  Sign In
                </UnstyledButton>
              </>
            )}
          </>
        )}
      </AppShell.Navbar>

      <AppShell.Main>{children}</AppShell.Main>
    </AppShell>
  );
}

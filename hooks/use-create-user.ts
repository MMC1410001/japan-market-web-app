import { useMutation } from "@tanstack/react-query";
import { CreateUserInput } from "../common/user/types";

async function createUser(userData: CreateUserInput) {
  const res = await fetch(`/api/user/create`, {
    method: "POST",
    body: JSON.stringify(userData),
    headers: {
      "Content-Type": "application/json",
    },
  });
  // TODO: zod validate?
  if (!res.ok) {
    throw Error("failed to register user");
  }
  return await res.json();
}

export function useCreateUser() {
  return useMutation({ mutationKey: ["temp"], mutationFn: createUser });
}

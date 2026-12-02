import { ORPCError } from "@orpc/client";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import type { SubmitEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { orpc } from "@/lib/orpc";

const DEFAULT_NAME = "shipstarter";

const errorMessage = (error: Error) =>
  error instanceof ORPCError && error.code === "BAD_REQUEST"
    ? "The API rejected that name. Use 1 to 64 characters."
    : "Could not reach the API.";

/** Calls the `hello` procedure through TanStack Query and shows the answer. */
export const HelloDemo = () => {
  const [name, setName] = useState(DEFAULT_NAME);
  const hello = useQuery({
    ...orpc.hello.queryOptions({ input: { name } }),
    placeholderData: keepPreviousData,
  });

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get("name");
    const nextName = typeof value === "string" ? value : "";
    if (nextName === name) {
      hello.refetch().catch(() => true);
      return;
    }
    setName(nextName);
  };

  const result = hello.isError
    ? errorMessage(hello.error)
    : (hello.data?.message ?? "Loading…");

  return (
    <div className="grid gap-5">
      <form className="grid gap-2" onSubmit={handleSubmit}>
        <Label htmlFor="hello-name">Name</Label>
        <div className="flex gap-2">
          <Input
            id="hello-name"
            name="name"
            defaultValue={DEFAULT_NAME}
            autoComplete="off"
            className="flex-1"
          />
          <Button type="submit" disabled={hello.isFetching}>
            Send
          </Button>
        </div>
      </form>
      <output
        htmlFor="hello-name"
        aria-live="polite"
        className={
          hello.isError
            ? "text-destructive text-sm"
            : "font-heading text-2xl font-medium tracking-tight"
        }
      >
        {result}
      </output>
    </div>
  );
};

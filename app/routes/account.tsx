import { json, redirect, type LoaderFunctionArgs } from "react-router";
import { authenticateRequest } from "@wacht/react-router/server";
import type { Route } from "./+types/account";

export async function loader({ request }: LoaderFunctionArgs) {
  const result = await authenticateRequest(request);

  if (!result.auth.isAuthenticated) {
    throw redirect("/sign-in", { headers: result.headers });
  }

  return json(
    {
      userId: result.auth.userId,
      organizationId: result.auth.organizationId,
      workspaceId: result.auth.workspaceId,
    },
    { headers: result.headers },
  );
}

export default function Account({ loaderData }: Route.ComponentProps) {
  return (
    <main className="container mx-auto p-8 max-w-2xl">
      <h1 className="text-2xl font-medium">Account</h1>
      <p className="mt-2 text-sm text-gray-600">
        Protected via <code>authenticateRequest()</code> in this route&apos;s loader.
      </p>
      <pre className="mt-6 rounded border bg-gray-50 p-4 text-sm overflow-x-auto">
        {JSON.stringify(loaderData, null, 2)}
      </pre>
    </main>
  );
}

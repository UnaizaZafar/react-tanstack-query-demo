"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ReduxProviders from "../redux/ReduxProviders";

export default function Home({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const queryClient = new QueryClient();

  return (
    <ReduxProviders>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </ReduxProviders>
  );
}

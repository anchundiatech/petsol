"use client";

import { createContext, useContext, type ReactNode } from "react";
import { createClient } from "@solana/kit";
import { solanaRpc } from "@solana/kit-plugin-rpc";
import { walletSigner } from "@solana/kit-plugin-wallet";

export const SOLANA_CHAIN = "solana:devnet" as const;
export const SOLANA_RPC_URL = "https://api.devnet.solana.com";

function buildClient() {
  return createClient()
    .use(walletSigner({ chain: SOLANA_CHAIN }))
    .use(solanaRpc({ rpcUrl: SOLANA_RPC_URL }));
}

export type SolanaClient = ReturnType<typeof buildClient>;

// Singleton: survives React StrictMode double-mounts without disposing the
// wallet listeners. On the server the wallet plugin is an inert stub.
let client: SolanaClient | undefined;
function getClient(): SolanaClient {
  return (client ??= buildClient());
}

const SolanaClientContext = createContext<SolanaClient | null>(null);

export function SolanaProvider({ children }: { children: ReactNode }) {
  return (
    <SolanaClientContext.Provider value={getClient()}>
      {children}
    </SolanaClientContext.Provider>
  );
}

export function useSolanaClient(): SolanaClient {
  const c = useContext(SolanaClientContext);
  if (!c) throw new Error("useSolanaClient must be used inside <SolanaProvider>");
  return c;
}

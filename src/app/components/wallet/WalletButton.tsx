"use client";

import { useState, type CSSProperties } from "react";
import {
  useConnect,
  useConnectedWallet,
  useDisconnect,
  useWallets,
  useWalletStatus,
} from "@solana/kit-plugin-wallet/react";
import { useSolanaClient } from "@/lib/solana-client";

const baseStyle: CSSProperties = {
  backgroundColor: "#18181b",
  color: "#ffffff",
  borderRadius: "8px",
  fontSize: "14px",
  fontWeight: 400,
  height: "38px",
  padding: "0 16px",
  border: "none",
  cursor: "pointer",
};

const short = (a: string) => `${a.slice(0, 4)}…${a.slice(-4)}`;

export function WalletButton({ style }: { style?: CSSProperties }) {
  const client = useSolanaClient();
  const status = useWalletStatus(client);
  const wallets = useWallets(client);
  const connected = useConnectedWallet(client);
  const { dispatch: connect, isRunning: connecting } = useConnect(client);
  const { dispatch: disconnect } = useDisconnect(client);
  const [open, setOpen] = useState(false);

  const merged = { ...baseStyle, ...style };

  if (status === "pending") return null; // avoid flashing before auto-reconnect

  if (connected) {
    return (
      <button style={merged} onClick={() => disconnect()} title="Disconnect">
        {short(connected.account.address)}
      </button>
    );
  }

  return (
    <div style={{ position: "relative" }}>
      <button style={merged} disabled={connecting} onClick={() => setOpen((o) => !o)}>
        {connecting ? "Connecting…" : "Select Wallet"}
      </button>
      {open && (
        <ul
          style={{
            position: "absolute",
            right: 0,
            top: "44px",
            margin: 0,
            padding: "8px",
            listStyle: "none",
            background: "#fff",
            border: "1px solid #e4e4e7",
            borderRadius: "8px",
            minWidth: "200px",
            zIndex: 50,
          }}
        >
          {wallets.length === 0 && (
            <li style={{ padding: "8px", fontSize: "13px", color: "#6b6b6b" }}>
              No Solana wallets detected
            </li>
          )}
          {wallets.map((w) => (
            <li key={w.name}>
              <button
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  width: "100%",
                  padding: "8px",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "14px",
                }}
                onClick={async () => {
                  setOpen(false);
                  try {
                    await connect(w);
                  } catch (e) {
                    if ((e as Error).name !== "AbortError") console.error(e);
                  }
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={w.icon} alt="" width={20} height={20} />
                {w.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

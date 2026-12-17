import { useEffect, useState } from "react";
import { useConnectedWallet } from "@solana/kit-plugin-wallet/react";
import { useSolanaClient } from "@/lib/solana-client";
import { WalletButton } from "./WalletButton";
import { useAuthUser } from "@/hooks/useAuthUser";
import { useSolBalance } from "@/hooks/useSolBalance";
import { logWalletLinked } from "@/lib/onchainService";

const WalletBadge = () => {
  const client = useSolanaClient();
  const wallet = useConnectedWallet(client);
  const connected = wallet !== null;
  const address = wallet?.account.address;
  const { user, signInWithWallet } = useAuthUser();
  const { balance } = useSolBalance();
  const [signing, setSigning] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setError(null);
  }, [connected]);

  const handleSignIn = async () => {
    setSigning(true);
    setError(null);
    try {
      const data = await signInWithWallet();
      const newUserId = data?.user?.id;
      if (newUserId && address) await logWalletLinked(newUserId, address);
    } catch (e) {
      setError(e instanceof Error ? e.message : "No se pudo autenticar");
    } finally {
      setSigning(false);
    }
  };

  return (
    <div className="flex items-center gap-2">
      {connected && balance !== null && (
        <span className="hidden sm:inline-flex items-center rounded-full border-2 border-foreground/80 bg-background px-3 py-1.5 text-[11px] font-bold">
          {balance.toFixed(2)} SOL
        </span>
      )}
      <WalletButton />
      {connected && !user && (
        <button
          onClick={handleSignIn}
          disabled={signing}
          className="rounded-full border-2 border-foreground/80 bg-secondary px-3 py-2 text-[11px] font-bold disabled:opacity-50"
        >
          {signing ? "Firmando…" : "Guardar en la nube"}
        </button>
      )}
      {error && (
        <span className="hidden md:inline text-[10px] text-destructive font-semibold">
          {error}
        </span>
      )}
    </div>
  );
};

export default WalletBadge;

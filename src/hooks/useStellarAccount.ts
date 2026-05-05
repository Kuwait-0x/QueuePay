import { useQuery } from '@tanstack/react-query';
import { useWalletStore } from '@store/walletStore';

// Fetches and caches Stellar account balance via React Query.
// Returns cached data when offline.
export function useStellarAccount() {
  const { publicKey, setBalance } = useWalletStore();

  const query = useQuery({
    queryKey: ['account', publicKey],
    enabled: !!publicKey,
    staleTime: 30_000,
    queryFn: async () => {
      // TODO: call HorizonClient.loadAccount(publicKey)
      // Call setBalance(account.balances[xlm])
      // Return full AccountResponse
      throw new Error('TODO: implement queryFn');
    },
  });

  return {
    account: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
  };
}

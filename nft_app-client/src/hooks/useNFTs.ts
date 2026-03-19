import { useCurrentAccount, useSuiClient } from '@mysten/dapp-kit';
import { useQuery } from '@tanstack/react-query';

const PACKAGE_ID = import.meta.env.VITE_PACKAGE_ID;

export type NFTFields = {
    name: string;
    description: string;
    image_url: string;
    creator: string;
    created_at_epoch: string; 
};

export type NFTData = {
    id: string;
    fields: NFTFields;
};

/**
 * Custom hook to fetch NFTs owned by the current account.
 * Uses TanStack Query for caching, polling, and state management.
 */
export function useNFTs() {
    const account = useCurrentAccount();
    const suiClient = useSuiClient();

    return useQuery({
        // Unique key for this query, includes address to refetch when account changes
        queryKey: ['nfts', account?.address],
        
        // Fetcher function
        queryFn: async () => {
            if (!account?.address) return [];

            const { data } = await suiClient.getOwnedObjects({
                owner: account.address,
                filter: { StructType: `${PACKAGE_ID}::nft::SuiNFT` },
                options: { showContent: true },
            });

            // Map and safely extract fields
            return data.map((obj) : NFTData => ({
                id: obj.data?.objectId ?? '',
                fields: (obj.data?.content as any)?.fields as NFTFields,
            }));
        },

        // Best Practices & Polling
        enabled: !!account?.address,
        refetchInterval: 5000, // Poll every 5 seconds for background updates
        staleTime: 10000,      // Consider data fresh for 10 seconds
        gcTime: 1000 * 60 * 5, // Keep in cache for 5 minutes
        refetchOnWindowFocus: true, // Refetch when user returns to tab
        
        // Error handling configuration
        retry: 3,
        retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 30000),
    });
}

import React from 'react'; 

import ReactDOM from 'react-dom/client'; 

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'; 

import { SuiClientProvider, WalletProvider, createNetworkConfig } from '@mysten/dapp-kit'; 

// import { getFullnodeUrl } from '@mysten/sui/client';  // Removed as it's not exported in this version

import '@mysten/dapp-kit/dist/index.css'; 

import App from './App'; 

import './index.css'; 

  

const { networkConfig } = createNetworkConfig({ 

    testnet: { url: 'https://fullnode.testnet.sui.io:443' },  // Replaced getFullnodeUrl('testnet') with hardcoded URL

    mainnet: { url: 'https://fullnode.mainnet.sui.io:443' },  // Replaced getFullnodeUrl('mainnet') with hardcoded URL

}); 

  

const queryClient = new QueryClient({ 

    defaultOptions: { 

        queries: { staleTime: 5000, refetchOnWindowFocus: false }, 

    }, 

}); 

  

ReactDOM.createRoot(document.getElementById('root')!).render( 

    <React.StrictMode> 

        <QueryClientProvider client={queryClient}> 

            <SuiClientProvider networks={networkConfig} defaultNetwork='testnet'> 

                <WalletProvider autoConnect> 

                    <App /> 

                </WalletProvider> 

            </SuiClientProvider> 

        </QueryClientProvider> 

    </React.StrictMode> 

);
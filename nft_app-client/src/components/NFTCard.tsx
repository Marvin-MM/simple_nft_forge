import { useState } from 'react';
import { useSignAndExecuteTransaction } from '@mysten/dapp-kit';
import { Transaction } from '@mysten/sui/transactions';
import { useQueryClient } from '@tanstack/react-query';
import type { NFTData } from '../hooks/useNFTs';

const PACKAGE_ID = import.meta.env.VITE_PACKAGE_ID;

export default function NFTCard({ nft }: { nft: NFTData }) {
    const queryClient = useQueryClient();
    const { mutate: signAndExecute } = useSignAndExecuteTransaction();
    const [recipient, setRecipient] = useState('');
    const [isTransferring, setIsTransferring] = useState(false);

    const handleTransfer = () => {
        if (!recipient.startsWith('0x')) return;
        const txb = new Transaction();
        txb.moveCall({
            target: `${PACKAGE_ID}::nft::transfer_nft`,
            arguments: [txb.object(nft.id), txb.pure.address(recipient)],
        });

        signAndExecute({ transaction: txb }, {
            onSuccess: () => {
                queryClient.invalidateQueries({ queryKey: ['nfts'] });
                setIsTransferring(false);
            },
        });
    };

    const handleBurn = () => {
        if (!confirm("CRITICAL_ACTION: Permanent asset destruction. Proceed?")) return;
        const txb = new Transaction();
        txb.moveCall({
            target: `${PACKAGE_ID}::nft::burn`,
            arguments: [txb.object(nft.id)],
        });

        signAndExecute({ transaction: txb }, {
            onSuccess: () => queryClient.invalidateQueries({ queryKey: ['nfts'] }),
        });
    };

    return (
        <div className='pro-panel overflow-hidden group hover:border-brand-red transition-all duration-300'>
            <div className="relative aspect-square bg-[#0a0a0a] p-4">
                <img src={nft.fields?.image_url} alt={nft.fields?.name} className='w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0' />
                <div className="absolute top-4 right-4">
                    <button onClick={handleBurn} className="p-2 bg-black/80 text-brand-red hover:bg-brand-red hover:text-black transition-colors border border-brand-red/20">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                </div>
            </div>
            
            <div className='p-6 flex flex-col gap-4'>
                <h3 className='text-lg font-black text-white uppercase tracking-tighter'>{nft.fields?.name}</h3>
                
                {!isTransferring ? (
                    <button onClick={() => setIsTransferring(true)} className="w-full py-2 bg-white/5 border border-white/10 text-[10px] font-black tracking-widest uppercase hover:bg-brand-red hover:text-black transition-all">
                        Initiate_Transfer
                    </button>
                ) : (
                    <div className="flex flex-col gap-2 animate-fade-in">
                        <input 
                            value={recipient} onChange={e => setRecipient(e.target.value)}
                            placeholder="RECIPIENT_ADDRESS (0x...)"
                            className="pro-input px-3 py-2 text-[10px] font-mono"
                        />
                        <div className="grid grid-cols-2 gap-2">
                            <button onClick={handleTransfer} className="py-2 bg-brand-red text-black text-[10px] font-black uppercase">Send</button>
                            <button onClick={() => setIsTransferring(false)} className="py-2 bg-white/5 text-white text-[10px] font-black uppercase">Cancel</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
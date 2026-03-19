import { useState } from 'react'; 
import { useSignAndExecuteTransaction, useCurrentAccount } from '@mysten/dapp-kit'; 
import { Transaction } from '@mysten/sui/transactions'; 
import { useQueryClient } from '@tanstack/react-query';
  
const PACKAGE_ID = import.meta.env.VITE_PACKAGE_ID; 
  
export default function MintForm() { 
    const account = useCurrentAccount(); 
    const queryClient = useQueryClient();
    const [name, setName] = useState(''); 
    const [description, setDescription] = useState(''); 
    const [imageUrl, setImageUrl] = useState(''); 
    const [txDigest, setTxDigest] = useState<string | null>(null); 
    const [error, setError] = useState<string | null>(null); 
  
    const { mutate: signAndExecute, isPending } = useSignAndExecuteTransaction(); 
  
    const handleMint = () => { 
        if (!name || !description || !imageUrl) { 
            setError('VALIDATION_ERROR: Missing artifact parameters.'); 
            return; 
        } 
        setError(null); 
        setTxDigest(null); 
  
        const txb = new Transaction(); 
        txb.moveCall({ 
            target: `${PACKAGE_ID}::nft::mint`, 
            arguments: [ 
                txb.pure.string(name), 
                txb.pure.string(description), 
                txb.pure.string(imageUrl), 
            ], 
        }); 
  
        signAndExecute( 
            { transaction: txb }, 
            { 
                onSuccess: (result) => { 
                    setTxDigest(result.digest); 
                    setName(''); 
                    setDescription(''); 
                    setImageUrl(''); 
                    // Invalidate NFTs query to trigger an immediate refetch
                    queryClient.invalidateQueries({ queryKey: ['nfts', account?.address] });
                }, 
                onError: (err) => setError(err.message), 
            } 
        ); 
    }; 
  
    return ( 
        <div className='pro-panel p-8 flex flex-col gap-8'> 
            <div className="flex flex-col gap-2">
                <h2 className='text-xs font-black tracking-widest text-brand-red uppercase'>Section 01</h2> 
                <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Forge Asset</h3>
            </div>

            <div className='flex flex-col gap-6'> 
                <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Descriptor</label>
                    <input 
                        value={name} onChange={e => setName(e.target.value)} 
                        placeholder='ASSET_TITLE' 
                        className='pro-input px-4 py-4 rounded-none text-sm font-mono placeholder:text-gray-700' 
                    /> 
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Narrative</label>
                    <textarea 
                        value={description} onChange={e => setDescription(e.target.value)} 
                        placeholder='DATA_METADATA_EXPANSION' 
                        rows={3} 
                        className='pro-input px-4 py-4 rounded-none text-sm font-mono placeholder:text-gray-700 resize-none' 
                    /> 
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Source_URI</label>
                    <input 
                        value={imageUrl} onChange={e => setImageUrl(e.target.value)} 
                        placeholder='HTTPS://SUI_STORAGE.IO/...' 
                        className='pro-input px-4 py-4 rounded-none text-sm font-mono placeholder:text-gray-700' 
                    /> 
                </div>

                {imageUrl && imageUrl.startsWith('http') && (
                    <div className="border border-white/10 p-2">
                        <img src={imageUrl} alt="preview" className="w-full grayscale brightness-75 hover:grayscale-0 transition-all duration-300" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                    </div>
                )}

                <div className="flex flex-col gap-4">
                    {error && <div className='border-l-2 border-brand-red bg-brand-red/5 text-brand-red text-[10px] font-mono p-4 uppercase'>{error}</div>} 
                    {txDigest && ( 
                        <div className='border-l-2 border-brand-green bg-brand-green/5 text-brand-green text-[10px] font-mono p-4 uppercase flex flex-col gap-2'> 
                            <span className="font-black tracking-widest">TRANSACTION_SUCCESS:</span>
                            <a href={`https://testnet.suivision.xyz/txblock/${txDigest}`} 
                                target='_blank' rel='noreferrer' className='hover:text-white underline truncate transition-colors'>
                                {txDigest}
                            </a> 
                        </div> 
                    )} 
                </div>

                <button 
                    onClick={handleMint} 
                    disabled={isPending || !account} 
                    className='btn-action-red py-5 px-6 rounded-none flex items-center justify-center gap-3 text-sm disabled:bg-gray-800 disabled:text-gray-600' 
                > 
                    {isPending ? (
                        <>
                            <svg className="animate-spin h-4 w-4 text-black" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            FORGING...
                        </>
                    ) : (
                        <>
                            EXECUTE_MINT
                        </>
                    )} 
                </button> 
            </div> 
        </div> 
    ); 
}

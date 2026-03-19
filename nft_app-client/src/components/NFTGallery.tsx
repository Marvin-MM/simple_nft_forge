import { useNFTs } from '../hooks/useNFTs'; 
import NFTCard from './NFTCard'; // <--- New Import

export default function NFTGallery() { 
    const { data: nfts = [], isLoading, isRefetching, refetch } = useNFTs(); 

    return ( 
        <div className="w-full"> 
            <div className='flex justify-between items-end mb-12 border-b border-white/10 pb-6'> 
                <div className="text-left">
                    <h2 className='text-xs font-black tracking-widest text-brand-red uppercase mb-2'>Section 02</h2> 
                    <div className="flex items-center gap-4">
                        <h3 className="text-3xl font-black text-white uppercase tracking-tighter">Asset Registry</h3>
                        {isRefetching && (
                            <span className="flex h-1.5 w-1.5 status-dot-green rounded-full" title="LIVE_SYNC"></span>
                        )}
                    </div>
                    <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mt-2">{nfts.length} Records Detected</p>
                </div>
                <button 
                    onClick={() => refetch()} 
                    disabled={isLoading}
                    className='text-[10px] font-black tracking-widest uppercase flex items-center gap-2 text-gray-400 hover:text-white bg-white/5 px-4 py-2 border border-white/10 transition-all disabled:opacity-20'
                > 
                    <svg className={`w-3 h-3 ${isRefetching ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    {isRefetching ? 'Syncing' : 'Refetch'}
                </button> 
            </div> 

            {isLoading ? ( 
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="pro-panel h-80 flex flex-col p-6 gap-6 animate-pulse">
                            <div className="w-full h-40 bg-white/5"></div>
                            <div className="h-4 bg-white/5 w-3/4"></div>
                            <div className="h-4 bg-white/5 w-1/2"></div>
                        </div>
                    ))}
                </div>
            ) : nfts.length === 0 ? ( 
                <div className='pro-panel border-dashed p-20 text-center flex flex-col items-center gap-6 animate-fade-in'> 
                    <div className="w-12 h-12 border border-white/10 flex items-center justify-center text-gray-700">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h3 className="text-sm font-black text-white uppercase tracking-widest">No Assets Indexed</h3>
                        <p className='text-gray-500 text-[10px] font-bold uppercase tracking-widest max-w-xs mx-auto leading-loose'>Registry is currently empty. Initialize forge to populate data.</p>
                    </div>
                </div> 
            ) : ( 
                <div className='grid grid-cols-1 md:grid-cols-2 gap-8 text-left'> 
                    {nfts.map((nft) => ( 
                        // <--- This is the key change: Using the new NFTCard component
                        <NFTCard key={nft.id} nft={nft} /> 
                    ))} 
                </div> 
            )} 
        </div> 
    ); 
}
import { ConnectButton, useCurrentAccount } from '@mysten/dapp-kit'; 
import MintForm from './components/MintForm'; 
import NFTGallery from './components/NFTGallery'; 

export default function App() { 
    const account = useCurrentAccount(); 

    return ( 
        <div className='min-h-screen bg-brand-black text-gray-200 flex flex-col font-sans selection:bg-brand-red selection:text-white'>
            {/* Header */} 
            <header className='sticky top-0 z-50 border-b border-white/10 py-5 px-6 sm:px-12 flex justify-between items-center bg-black transition-all'> 
                <div className='flex items-center gap-4'>
                    <div className="w-8 h-8 bg-brand-red flex items-center justify-center">
                        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-black" stroke="currentColor" strokeWidth="3">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                    </div>
                    <h1 className='text-xl font-bold font-display tracking-widest text-white'>Nexus<span className="text-brand-red">Vault</span></h1> 
                </div>
                <ConnectButton className="bg-white! text-black! hover:bg-brand-red! rounded-none! border-none! transition-all font-bold uppercase text-xs tracking-widest px-6!" /> 
            </header> 

            {/* Main Content */} 
            <main className='flex-1 max-w-7xl w-full mx-auto px-6 sm:px-12 py-20 relative z-10'> 
                {!account ? ( 
                    <div className='flex flex-col items-start justify-center min-h-[50vh] animate-fade-in'> 
                        <div className="inline-block px-3 py-1 bg-brand-red text-black text-[10px] font-bold tracking-[0.2em] uppercase mb-8">
                            High Performance Protocol
                        </div>
                        <h2 className='text-6xl md:text-8xl font-black font-display mb-8 tracking-tighter leading-none text-white uppercase'>
                            Direct <br />
                            <span className="text-brand-red">Asset</span> Forge
                        </h2> 
                        <p className='text-gray-400 text-lg sm:text-xl max-w-xl mb-12 leading-relaxed font-light border-l-2 border-brand-red pl-6'>
                            Professional grade NFT minting on Sui. Secure, fast, and optimized for high-value digital collections.
                        </p> 
                        <div className="group">
                            <ConnectButton className="px-10! py-5! bg-brand-red! text-black! font-black! rounded-none! border-none! text-sm! tracking-widest! uppercase! hover:bg-white! transition-all!" /> 
                        </div>
                    </div> 
                ) : ( 
                    <div className='grid lg:grid-cols-12 gap-16 animate-fade-in'> 
                        <div className="lg:col-span-4 relative">
                            <div className="sticky top-32">
                                <MintForm /> 
                            </div>
                        </div>
                        <div className="lg:col-span-8">
                            <NFTGallery /> 
                        </div>
                    </div> 
                )} 
            </main> 
        </div> 
    ); 
}

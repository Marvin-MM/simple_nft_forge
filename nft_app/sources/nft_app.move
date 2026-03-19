module nft_app::nft {
    use std::string::{Self, String};
    use sui::event;
    use sui::package;
    use sui::display;

    // ── One-Time Witness ──────────────────────────────────────────
    public struct NFT has drop {}

    // ── NFT Struct ────────────────────────────────────────────────
    public struct SuiNFT has key, store {
        id: UID,
        name: String,
        description: String,
        image_url: String,
        creator: address,
        created_at_epoch: u64,
    }

    // ── Events ────────────────────────────────────────────────────
    public struct NFTMinted has copy, drop {
        nft_id: address,
        name: String,
        creator: address,
    }

    public struct NFTTransferred has copy, drop {
        nft_id: address,
        from: address,
        to: address,
    }

    public struct NFTBurned has copy, drop {
        nft_id: address,
        owner: address,
    }

    // ── Module Init ───────────────────────────────────────────────
    fun init(otw: NFT, ctx: &mut TxContext) {
        let publisher = package::claim(otw, ctx);
        let mut display = display::new<SuiNFT>(&publisher, ctx);
        
        display::add(&mut display, string::utf8(b"name"),        string::utf8(b"{name}"));
        display::add(&mut display, string::utf8(b"description"), string::utf8(b"{description}"));
        display::add(&mut display, string::utf8(b"image_url"),   string::utf8(b"{image_url}"));
        display::add(&mut display, string::utf8(b"creator"),     string::utf8(b"{creator}"));
        
        display::update_version(&mut display);
        transfer::public_transfer(publisher, tx_context::sender(ctx));
        transfer::public_transfer(display, tx_context::sender(ctx));
    }

    // ── Public Accessors (Getters for Tests) ──────────────────────
    public fun name(nft: &SuiNFT): &String { &nft.name }
    public fun description(nft: &SuiNFT): &String { &nft.description }

    // ── Mint ──────────────────────────────────────────────────────
    #[allow(lint(self_transfer))] // hide warning
    public fun mint(
        name: vector<u8>,
        description: vector<u8>,
        image_url: vector<u8>,
        ctx: &mut TxContext
    ) {
        let creator = tx_context::sender(ctx);
        let nft = SuiNFT {
            id: object::new(ctx),
            name: string::utf8(name),
            description: string::utf8(description),
            image_url: string::utf8(image_url),
            creator,
            created_at_epoch: tx_context::epoch(ctx),
        };
        
        let nft_id = object::uid_to_address(&nft.id);
        event::emit(NFTMinted { nft_id, name: nft.name, creator });
        transfer::public_transfer(nft, creator);
    }

    // ── Transfer ──────────────────────────────────────────────────
    public fun transfer_nft(
        nft: SuiNFT,
        recipient: address,
    ) {
        let nft_id = object::uid_to_address(&nft.id);
        // Note: We removed TxContext here as it wasn't strictly needed for the transfer logic
        event::emit(NFTTransferred { nft_id, from: nft.creator, to: recipient });
        transfer::public_transfer(nft, recipient);
    }

    // ── Burn ──────────────────────────────────────────────────────
    public fun burn(nft: SuiNFT, ctx: &mut TxContext) {
        let owner = tx_context::sender(ctx);
        let SuiNFT { id, name:_, description:_, image_url:_, creator:_, created_at_epoch:_ } = nft;
        
        let nft_id = object::uid_to_address(&id);
        event::emit(NFTBurned { nft_id, owner });
        object::delete(id);
    }
}
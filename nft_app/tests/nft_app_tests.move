#[test_only]
module nft_app::nft_tests {
    use sui::test_scenario::{Self, next_tx, ctx};
    use nft_app::nft::{Self, SuiNFT}; // Removed unused 'NFT'
    use std::string;

    #[test]
    fun test_mint_transfer_burn() {
        let admin = @0xAD;
        let user1 = @0x1;
        let user2 = @0x2;

        let mut scenario_val = test_scenario::begin(admin);
        let scenario = &mut scenario_val;

        // Mint
        next_tx(scenario, user1);
        {
            nft::mint(
                b"Sui Voyager", 
                b"A brave explorer", 
                b"https://example.com/nft.png", 
                ctx(scenario)
            );
        };

        // Transfer
        next_tx(scenario, user1);
        {
            let nft = test_scenario::take_from_sender<SuiNFT>(scenario);
            // This now works because we added the 'name' function to the module
            assert!(string::utf8(b"Sui Voyager") == *nft::name(&nft), 1);
            
            nft::transfer_nft(nft, user2);
        };

        // Burn
        next_tx(scenario, user2);
        {
            let nft = test_scenario::take_from_sender<SuiNFT>(scenario);
            nft::burn(nft, ctx(scenario));
        };

        test_scenario::end(scenario_val);
    }
}

import "dotenv/config";

import {
    getNgxStockQuote,
    getNgxEtfQuote,
    getUsQuote
} from "../services/marketDataService.js";

const testMarketData = async () => {
    try {
        // Test NGX stock
        const gtco = await getNgxStockQuote("GTCO");
        console.log("\nGTCO STOCK:");
        console.log(gtco);

        // Test NGX ETF
        const vetgrif30 = await getNgxEtfQuote("VETGRIF30");
        console.log("\nVETGRIF30 ETF:");
        console.log(vetgrif30);

        // Test US ETF
        const vti = await getUsQuote("VTI");
        console.log("\nVTI ETF:");
        console.log(vti);

    } catch (error) {
        console.error("Market data test failed:", error.message);
    }
};

testMarketData();
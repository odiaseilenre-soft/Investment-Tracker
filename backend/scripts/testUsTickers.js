import "dotenv/config"
import env from "../config/env.js";

const apikey = env.NGN_MARKET_API_KEY;

try {
    const response = await fetch(
        "https://api.ngnmarket.com/v1/us/tickers",
        {
            headers: {
                Authorization: `Bearer ${apikey}`,
                Accept: "Application.json"
            },
            signal: AbortSignal.timeout(15000)
        }
    );
    const data = await response.json();
    console.log("HTTP status:", response.status);
    console.log(JSON.stringify(data,null,2));
} catch (error) {
    console.error("Error detail: ", error.message);
}
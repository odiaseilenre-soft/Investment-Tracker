
import "dotenv/config";

const apiKey = process.env.NGN_MARKET_API_KEY;

if (!apiKey) {
    throw new Error("NGN_MARKET_API_KEY is missing from .env");
}

try {
    const response = await fetch(
        "https://api.ngnmarket.com/v1/market/snapshot",
        {
            headers: {
                Authorization: `Bearer ${apiKey}`,
                Accept: "application/json"
            },
            signal: AbortSignal.timeout(15000)
        }
    );

    console.log("HTTP status:", response.status);

    const data = await response.json();

    console.log(JSON.stringify(data, null, 2));
} catch (error) {
    console.error("Request failed:", error.message);
    console.error(
        "Cause:",
        error.cause?.code ?? error.cause?.message ?? "No additional cause"
    );
}

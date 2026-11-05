
import "dotenv/config";

const apiKey = process.env.NGN_MARKET_API_KEY;

if (!apiKey) {
    throw new Error("NGN_MARKET_API_KEY is missing from .env");
}

const response = await fetch(
    "https://api.ngnmarket.com/v1/account/usage",
    {
        headers: {
            Authorization: `Bearer ${apiKey}`
        }
    }
);

const data = await response.json();

console.log("HTTP status:", response.status);
console.log(JSON.stringify(data, null, 2));
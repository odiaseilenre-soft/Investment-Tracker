import AppError from "../utils/AppError.js";

const EXCHANGE_RATE_URL = "https://open.er-api.com/v6/latest/USD";

// Store the rate in memory so we do not call the provider
// every time the portfolio endpoint is requested.
let cachedRate = null;

export const getUsdNgnRate = async () => {
    // Reuse the cached rate while it is still valid.
    if (
        cachedRate &&
        Date.now() < cachedRate.nextUpdate
    ) {
        return cachedRate;
    }

    try {
        const response = await fetch(EXCHANGE_RATE_URL);

        if (!response.ok) {
            throw new Error("Exchange-rate provider request failed");
        }

        const data = await response.json();

        if (
            data.result !== "success" ||
            !Number.isFinite(data.rates?.NGN) ||
            data.rates.NGN <= 0 ||
            !Number.isFinite(data.time_next_update_unix)
        ) {
            throw new Error("Invalid exchange-rate response");
        }

        cachedRate = {
            USD_NGN: data.rates.NGN,
            lastUpdated: data.time_last_update_utc,
            nextUpdate: data.time_next_update_unix * 1000,
            source: "ExchangeRate-API"
        };

        return cachedRate;

    } catch (error) {
        throw new AppError(
            "Unable to retrieve the exchange rate",
            503
        );
    }
};

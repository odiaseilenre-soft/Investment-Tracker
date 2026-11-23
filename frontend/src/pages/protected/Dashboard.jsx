import { useEffect, useState } from "react";
import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    PieChart,
    Pie,
    Cell,
    Legend
} from "recharts";

import { getPortfolio } from "../../services/portfolio.js";

const COLORS = [
    "#2563eb",
    "#ea580c",
    "#16a34a",
    "#9333ea",
    "#0891b2",
    "#ca8a04"
];

// Convert an amount from one currency to another.
// The exchange rate represents NGN per USD.
const convertCurrency = (amount, fromCurrency, toCurrency, exchangeRate) => {
    const value = Number(amount) || 0;

    if (fromCurrency === toCurrency) {
        return value;
    }

    if (fromCurrency === "USD" && toCurrency === "NGN") {
        return value * exchangeRate;
    }

    if (fromCurrency === "NGN" && toCurrency === "USD") {
        return value / exchangeRate;
    }

    return 0;
};

// Format values using the selected currency.
const formatCurrency = (value, currency) => {
    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency,
        maximumFractionDigits: 2
    }).format(value || 0);
};

const Dashboard = () => {
    const [portfolio, setPortfolio] = useState(null);
    const [currency, setCurrency] = useState("NGN");
    const [dateRange, setDateRange] = useState("30d");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPortfolio = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await getPortfolio();

                // getPortfolio currently returns response.data.
                setPortfolio(response.data ?? response);

            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    err.message ||
                    "Unable to retrieve portfolio data."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchPortfolio();
    }, []);

    if (loading) {
        return (
            <main className="flex grow items-center justify-center">
                <p className="text-gray-500">
                    Loading your portfolio...
                </p>
            </main>
        );
    }

    if (error) {
        return (
            <main className="flex grow items-center justify-center">
                <p className="text-red-600">{error}</p>
            </main>
        );
    }

    if (!portfolio) {
        return null;
    }

    const investments = portfolio.investments ?? [];

    // Expected backend exchange-rate property:
    // NGN per USD.
    const exchangeRate = Number(
        portfolio.exchangeRates?.USD_NGN
    );

    const hasValidExchangeRate =
        Number.isFinite(exchangeRate) && exchangeRate > 0;

    // Convert every investment into the selected currency.
    const convertedInvestments = investments.map((item) => ({
        ...item,

        convertedMarketValue: convertCurrency(
            item.marketValue,
            item.currency,
            currency,
            exchangeRate
        ),

        convertedCostBasis: convertCurrency(
            item.costBasis,
            item.currency,
            currency,
            exchangeRate
        ),

        convertedUnrealizedProfitLoss: convertCurrency(
            item.unrealizedProfitLoss,
            item.currency,
            currency,
            exchangeRate
        )
    }));

    // Calculate consolidated portfolio totals.
    const values = convertedInvestments.reduce(
        (totals, item) => {
            totals.totalPortfolio += item.convertedMarketValue;
            totals.amountInvested += item.convertedCostBasis;

            totals.unrealizedProfitLoss +=
                item.convertedUnrealizedProfitLoss;

            return totals;
        },
        {
            totalPortfolio: 0,
            amountInvested: 0,
            unrealizedProfitLoss: 0
        }
    );

    // Calculate return percentage from consolidated values.
    const returnPercentage = values.amountInvested > 0
        ? (values.unrealizedProfitLoss / values.amountInvested) * 100
        : 0;

    // Count investments that currently have units held.
    const numberOfHoldings = investments.filter(
        (item) => Number(item.quantity) > 0
    ).length;

    // Asset allocation by individual investment.
    const allocationData = convertedInvestments
        .filter((item) => item.convertedMarketValue > 0)
        .map((item) => ({
            name: item.symbol || item.name,
            value: item.convertedMarketValue
        }));

    // Historical performance must come from backend data.
    const performanceData = portfolio.performanceData ?? [];

    // Convert each historical snapshot into the selected display currency.
    const performanceChartData = performanceData.map((snapshot) => {
        const snapshotCurrencies = snapshot.currencies ?? [];

        const historicalRate = Number(
            snapshot.exchangeRates?.USD_NGN
        );

        const hasHistoricalRate =
            snapshot.exchangeRates?.available === true &&
            Number.isFinite(historicalRate) &&
            historicalRate > 0;

        let portfolioValue = 0;
        let conversionAvailable = true;

        for (const item of snapshotCurrencies) {
            const marketValue = Number(item.totalMarketValue) || 0;

            if (item.currency === currency) {
                portfolioValue += marketValue;
                continue;
            }

            // Convert USD to NGN.
            if (item.currency === "USD" && currency === "NGN") {
                if (!hasHistoricalRate) {
                    conversionAvailable = false;
                    break;
                }

                portfolioValue += marketValue * historicalRate;
                continue;
            }

            // Convert NGN to USD.
            if (item.currency === "NGN" && currency === "USD") {
                if (!hasHistoricalRate) {
                    conversionAvailable = false;
                    break;
                }

                portfolioValue += marketValue / historicalRate;
            }
        }

        return {
            date: snapshot.dateKey,
            value: conversionAvailable ? portfolioValue : null
        };
    });

    // Filter historical performance according to the selected date range.
    const filteredPerformanceData = (() => {
        if (dateRange === "all") {
            return performanceChartData;
        }

        const today = new Date();

        // Use local calendar dates for the selected period.
        const startDate = new Date(
            today.getFullYear(),
            today.getMonth(),
            today.getDate()
        );

        switch (dateRange) {
            case "7d":
                startDate.setDate(startDate.getDate() - 6);
                break;

            case "30d":
                startDate.setDate(startDate.getDate() - 29);
                break;

            case "90d":
                startDate.setDate(startDate.getDate() - 89);
                break;

            case "1y":
                startDate.setFullYear(startDate.getFullYear() - 1);
                break;

            default:
                return performanceChartData;
        }

        const cutoffDate = [
            startDate.getFullYear(),
            String(startDate.getMonth() + 1).padStart(2, "0"),
            String(startDate.getDate()).padStart(2, "0")
        ].join("-");

        return performanceChartData.filter(
            (item) => item.date >= cutoffDate
        );
    })();

    return (
        <main className="flex flex-col grow bg-white px-4 py-5">

            {/* Dashboard heading */}
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div>
                    <h1 className="text-3xl font-bold text-blue-950">
                        Welcome to your Dashboard
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Here's an overview of your investment portfolio.
                    </p>
                </div>

                {/* Currency toggle */}
                <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">
                        Display currency:
                    </span>

                    <div className="flex rounded-lg border border-gray-300 p-1">
                        <button
                            type="button"
                            onClick={() => setCurrency("NGN")}
                            className={`px-4 py-2 rounded-md text-sm font-medium ${
                                currency === "NGN"
                                    ? "bg-blue-950 text-white"
                                    : "text-gray-600 hover:bg-gray-100"
                            }`}
                        >
                            NGN
                        </button>

                        <button
                            type="button"
                            onClick={() => setCurrency("USD")}
                            className={`px-4 py-2 rounded-md text-sm font-medium ${
                                currency === "USD"
                                    ? "bg-blue-950 text-white"
                                    : "text-gray-600 hover:bg-gray-100"
                            }`}
                        >
                            USD
                        </button>
                    </div>
                </div>
            </div>

            {!hasValidExchangeRate && (
                <div className="bg-amber-50 text-amber-800 p-4 rounded-lg mb-5">
                    A valid USD/NGN exchange rate is not available.
                    Portfolio conversion is temporarily unavailable.
                </div>
            )}

            {/* Portfolio summary cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 w-full">

                <div className="border border-gray-200 rounded-2xl p-5 shadow-sm">
                    <h3 className="text-gray-500 text-sm">
                        Total Portfolio
                    </h3>

                    <p className="text-3xl font-semibold text-blue-950 mt-3">
                        {formatCurrency(
                            values.totalPortfolio,
                            currency
                        )}
                    </p>

                    <p className="text-sm text-gray-500 mt-2">
                        Current market value
                    </p>
                </div>

                <div className="border border-gray-200 rounded-2xl p-5 shadow-sm">
                    <h3 className="text-gray-500 text-sm">
                        Amount Invested
                    </h3>

                    <p className="text-3xl font-semibold text-blue-950 mt-3">
                        {formatCurrency(
                            values.amountInvested,
                            currency
                        )}
                    </p>

                    <p className="text-sm text-gray-500 mt-2">
                        Total investment cost
                    </p>
                </div>

                <div className="border border-gray-200 rounded-2xl p-5 shadow-sm">
                    <h3 className="text-gray-500 text-sm">
                        Unrealised Gain/Loss
                    </h3>

                    <p className={`text-3xl font-semibold mt-3 ${
                        values.unrealizedProfitLoss >= 0
                            ? "text-green-600"
                            : "text-red-600"
                    }`}>
                        {formatCurrency(
                            values.unrealizedProfitLoss,
                            currency
                        )}
                    </p>

                    <p className="text-sm text-gray-500 mt-2">
                        {returnPercentage.toFixed(2)}% return
                    </p>
                </div>

                <div className="border border-gray-200 rounded-2xl p-5 shadow-sm">
                    <h3 className="text-gray-500 text-sm">
                        Number of Holdings
                    </h3>

                    <p className="text-3xl font-semibold text-blue-950 mt-3">
                        {numberOfHoldings}
                    </p>

                    <p className="text-sm text-gray-500 mt-2">
                        Stocks and ETFs
                    </p>
                </div>

            </div>

            {/* Charts section */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">

                {/* Portfolio performance */}
                <section className="border border-gray-200 rounded-2xl p-5 shadow-sm">

                    <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                        <div>
                            <h2 className="text-xl font-bold text-blue-950">
                                Portfolio Performance
                            </h2>

                            <p className="text-sm text-gray-500 mt-1">
                                Historical portfolio value in {currency}.
                            </p>
                        </div>

                        <select
                            value={dateRange}
                            onChange={(event) => setDateRange(event.target.value)}
                            className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="7d">Last 7 days</option>
                            <option value="30d">Last 30 days</option>
                            <option value="90d">Last 90 days</option>
                            <option value="1y">Last 1 year</option>
                            <option value="all">All history</option>
                        </select>

                    </div>

                    {filteredPerformanceData.some((item) => item.value !== null) ? (
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={filteredPerformanceData}>
                                <CartesianGrid strokeDasharray="5 5" />

                                <XAxis dataKey="date" />

                                <YAxis
                                    tickFormatter={(value) =>
                                        formatCurrency(value, currency)
                                    }
                                />

                                <Tooltip
                                    formatter={(value) => [
                                        value === null
                                            ? "Unavailable"
                                            : formatCurrency(value, currency),
                                        "Portfolio Value"
                                    ]}
                                    labelFormatter={(label) => `Date: ${label}`}
                                />

                                <Line
                                    type="monotone"
                                    dataKey="value"
                                    name="Portfolio Value"
                                    stroke="#2563eb"
                                    strokeWidth={3}
                                    dot={{ r: 4 }}
                                    activeDot={{ r: 7 }}
                                    connectNulls={false}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    ) : (
                        <p className="text-gray-500 py-10 text-center">
                            No historical performance data available.
                        </p>
                    )}

                </section>

                {/* Asset allocation */}
                <section className="border border-gray-200 rounded-2xl p-5 shadow-sm">

                    <div className="mb-5">
                        <h2 className="text-xl font-bold text-blue-950">
                            Asset Allocation
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                            Investment distribution in {currency}.
                        </p>
                    </div>

                    {allocationData.length > 0 ? (
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={allocationData}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={105}
                                >
                                    {allocationData.map((item, index) => (
                                        <Cell
                                            key={item.name}
                                            fill={COLORS[index % COLORS.length]}
                                        />
                                    ))}
                                </Pie>

                                <Tooltip
                                    formatter={(value) => [
                                        formatCurrency(value, currency),
                                        "Market Value"
                                    ]}
                                />

                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    ) : (
                        <p className="text-gray-500 py-10 text-center">
                            No asset allocation data available.
                        </p>
                    )}

                </section>

            </div>
        </main>
    );
};

export default Dashboard;

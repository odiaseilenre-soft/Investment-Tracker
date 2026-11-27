
import { useEffect, useState } from "react";
import { getPortfolio } from "../../services/portfolio.js";

const formatCurrency = (amount, currency) => {
    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency,
        maximumFractionDigits: 2
    }).format(amount || 0);
};

const formatPercentage = (value) => {
    return `${Number(value || 0).toFixed(2)}%`;
};

const Portfolio = () => {
    const [portfolio, setPortfolio] = useState(null);
    const [currency, setCurrency] = useState("NGN");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchPortfolio = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getPortfolio();
                setPortfolio(data);

            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    error.message ||
                    "Unable to retrieve portfolio"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchPortfolio();
    }, []);

    if (loading) {
        return (
            <div className="p-6 text-center text-gray-600">
                Loading portfolio...
            </div>
        );
    }

    if (error) {
        return (
            <div className="m-6 rounded-lg bg-red-100 p-4 text-red-700">
                {error}
            </div>
        );
    }

    if (!portfolio) {
        return <p className="p-6">No portfolio information available.</p>;
    }

    const currencyData = portfolio.currencies?.[currency];

    const currentInvestments = portfolio.investments?.filter(
        (investment) =>
            investment.currency === currency &&
            investment.quantity > 0
    ) || [];

    const closedInvestments = portfolio.investments?.filter(
        (investment) =>
            investment.currency === currency &&
            investment.quantity === 0 &&
            investment.realizedProfitLoss !== 0
    ) || [];

    const historicalData = portfolio.performanceData || [];

    return (
        <div className="space-y-8 p-4 md:p-6">

            {/* Page heading */}
            <div>
                <h1 className="text-2xl font-bold text-gray-800">
                    My Portfolio
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Monitor your investments and portfolio performance.
                </p>
            </div>

            {/* Currency selector */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-semibold text-gray-800">
                    Portfolio Overview
                </h2>

                <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm outline-none focus:border-blue-500"
                >
                    <option value="NGN">Nigerian Naira (NGN)</option>
                    <option value="USD">US Dollar (USD)</option>
                </select>
            </div>

            {!currencyData ? (
                <div className="rounded-lg border bg-white p-6 text-gray-500">
                    No {currency} portfolio data available.
                </div>
            ) : (
                <>
                    {/* Summary cards */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                        <SummaryCard
                            title="Total Cost Basis"
                            value={formatCurrency(
                                currencyData.totalCostBasis,
                                currency
                            )}
                        />

                        <SummaryCard
                            title="Current Market Value"
                            value={formatCurrency(
                                currencyData.totalMarketValue,
                                currency
                            )}
                        />

                        <SummaryCard
                            title="Realized Profit/Loss"
                            value={formatCurrency(
                                currencyData.totalRealizedProfitLoss,
                                currency
                            )}
                            positive={
                                currencyData.totalRealizedProfitLoss >= 0
                            }
                        />

                        <SummaryCard
                            title="Unrealized Profit/Loss"
                            value={formatCurrency(
                                currencyData.totalUnrealizedProfitLoss,
                                currency
                            )}
                            positive={
                                currencyData.totalUnrealizedProfitLoss >= 0
                            }
                        />

                    </div>

                    {/* Total performance */}
                    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                        <h2 className="text-lg font-semibold text-gray-800">
                            Overall Performance
                        </h2>

                        <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">

                            <div>
                                <p className="text-sm text-gray-500">
                                    Total Profit/Loss
                                </p>

                                <p className={`mt-2 text-2xl font-bold ${
                                    currencyData.totalProfitLoss >= 0
                                        ? "text-green-600"
                                        : "text-red-600"
                                }`}>
                                    {formatCurrency(
                                        currencyData.totalProfitLoss,
                                        currency
                                    )}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">
                                    Return Percentage
                                </p>

                                <p className={`mt-2 text-2xl font-bold ${
                                    currencyData.returnPercentage >= 0
                                        ? "text-green-600"
                                        : "text-red-600"
                                }`}>
                                    {formatPercentage(
                                        currencyData.returnPercentage
                                    )}
                                </p>
                            </div>

                        </div>
                    </div>

                    {/* Current holdings */}
                    <section className="space-y-4">
                        <div>
                            <h2 className="text-lg font-semibold text-gray-800">
                                Current Holdings
                            </h2>

                            <p className="text-sm text-gray-500">
                                Investments you currently own.
                            </p>
                        </div>

                        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
                            <table className="min-w-full text-sm">
                                <thead className="bg-gray-50 text-left text-gray-600">
                                    <tr>
                                        <th className="px-4 py-3">Investment</th>
                                        <th className="px-4 py-3">Market</th>
                                        <th className="px-4 py-3">Quantity</th>
                                        <th className="px-4 py-3">Current Price</th>
                                        <th className="px-4 py-3">Market Value</th>
                                        <th className="px-4 py-3">Cost Basis</th>
                                        <th className="px-4 py-3">Unrealized P/L</th>
                                        <th className="px-4 py-3">Return</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">
                                    {currentInvestments.length === 0 ? (
                                        <tr>
                                            <td
                                                colSpan="8"
                                                className="px-4 py-6 text-center text-gray-500"
                                            >
                                                No current holdings in this currency.
                                            </td>
                                        </tr>
                                    ) : (
                                        currentInvestments.map((investment) => (
                                            <tr key={investment.id}>
                                                <td className="px-4 py-4">
                                                    <div className="font-medium text-gray-800">
                                                        {investment.name}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        {investment.symbol}
                                                    </div>
                                                </td>

                                                <td className="px-4 py-4 text-gray-600">
                                                    {investment.market}
                                                </td>

                                                <td className="px-4 py-4 text-gray-600">
                                                    {investment.quantity}
                                                </td>

                                                <td className="px-4 py-4 text-gray-600">
                                                    {formatCurrency(
                                                        investment.currentPrice,
                                                        currency
                                                    )}
                                                </td>

                                                <td className="px-4 py-4 text-gray-600">
                                                    {formatCurrency(
                                                        investment.marketValue,
                                                        currency
                                                    )}
                                                </td>

                                                <td className="px-4 py-4 text-gray-600">
                                                    {formatCurrency(
                                                        investment.costBasis,
                                                        currency
                                                    )}
                                                </td>

                                                <td className={`px-4 py-4 font-medium ${
                                                    investment.unrealizedProfitLoss >= 0
                                                        ? "text-green-600"
                                                        : "text-red-600"
                                                }`}>
                                                    {formatCurrency(
                                                        investment.unrealizedProfitLoss,
                                                        currency
                                                    )}
                                                </td>

                                                <td className={`px-4 py-4 font-medium ${
                                                    investment.returnPercentage >= 0
                                                        ? "text-green-600"
                                                        : "text-red-600"
                                                }`}>
                                                    {formatPercentage(
                                                        investment.returnPercentage
                                                    )}
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    {/* Closed investments */}
                    <section className="space-y-4">
                        <div>
                            <h2 className="text-lg font-semibold text-gray-800">
                                Closed Investments
                            </h2>

                            <p className="text-sm text-gray-500">
                                Investments you have completely sold.
                            </p>
                        </div>

                        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
                            <table className="min-w-full text-sm">
                                <thead className="bg-gray-50 text-left text-gray-600">
                                    <tr>
                                        <th className="px-4 py-3">Investment</th>
                                        <th className="px-4 py-3">Symbol</th>
                                        <th className="px-4 py-3">Realized Profit/Loss</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">
                                    {closedInvestments.length === 0 ? (
                                        <tr>
                                            <td
                                                colSpan="3"
                                                className="px-4 py-6 text-center text-gray-500"
                                            >
                                                No closed investments.
                                            </td>
                                        </tr>
                                    ) : (
                                        closedInvestments.map((investment) => (
                                            <tr key={investment.id}>
                                                <td className="px-4 py-4 font-medium text-gray-800">
                                                    {investment.name}
                                                </td>

                                                <td className="px-4 py-4 text-gray-600">
                                                    {investment.symbol}
                                                </td>

                                                <td className={`px-4 py-4 font-medium ${
                                                    investment.realizedProfitLoss >= 0
                                                        ? "text-green-600"
                                                        : "text-red-600"
                                                }`}>
                                                    {formatCurrency(
                                                        investment.realizedProfitLoss,
                                                        currency
                                                    )}
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    {/* Historical performance */}
                    <section className="space-y-4">
                        <div>
                            <h2 className="text-lg font-semibold text-gray-800">
                                Historical Performance
                            </h2>

                            <p className="text-sm text-gray-500">
                                Historical portfolio snapshots for {currency}.
                            </p>
                        </div>

                        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
                            <table className="min-w-full text-sm">
                                <thead className="bg-gray-50 text-left text-gray-600">
                                    <tr>
                                        <th className="px-4 py-3">Date</th>
                                        <th className="px-4 py-3">Cost Basis</th>
                                        <th className="px-4 py-3">Market Value</th>
                                        <th className="px-4 py-3">Realized P/L</th>
                                        <th className="px-4 py-3">Unrealized P/L</th>
                                        <th className="px-4 py-3">Total P/L</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">
                                    {historicalData.map((record) => {
                                        const snapshot = record.currencies?.find(
                                            (item) => item.currency === currency
                                        );

                                        if (!snapshot) return null;

                                        return (
                                            <tr key={record._id}>
                                                <td className="px-4 py-4 text-gray-700">
                                                    {record.dateKey}
                                                </td>

                                                <td className="px-4 py-4 text-gray-600">
                                                    {formatCurrency(
                                                        snapshot.totalCostBasis,
                                                        currency
                                                    )}
                                                </td>

                                                <td className="px-4 py-4 text-gray-600">
                                                    {formatCurrency(
                                                        snapshot.totalMarketValue,
                                                        currency
                                                    )}
                                                </td>

                                                <td className="px-4 py-4 text-gray-600">
                                                    {formatCurrency(
                                                        snapshot.totalRealizedProfitLoss,
                                                        currency
                                                    )}
                                                </td>

                                                <td className="px-4 py-4 text-gray-600">
                                                    {formatCurrency(
                                                        snapshot.totalUnrealizedProfitLoss,
                                                        currency
                                                    )}
                                                </td>

                                                <td className={`px-4 py-4 font-medium ${
                                                    snapshot.totalProfitLoss >= 0
                                                        ? "text-green-600"
                                                        : "text-red-600"
                                                }`}>
                                                    {formatCurrency(
                                                        snapshot.totalProfitLoss,
                                                        currency
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </>
            )}
        </div>
    );
};

const SummaryCard = ({ title, value, positive }) => {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">{title}</p>

            <p className="mt-2 text-xl font-bold text-gray-800">
                {value}
            </p>

            {positive !== undefined && (
                <p className={`mt-2 text-xs font-medium ${
                    positive ? "text-green-600" : "text-red-600"
                }`}>
                    {positive ? "Positive" : "Negative"}
                </p>
            )}
        </div>
    );
};

export default Portfolio;

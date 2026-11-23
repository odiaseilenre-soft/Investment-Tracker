import { useEffect, useState } from "react";

import {
    getInvestments,
    getInvestmentById,
    createInvestment,
    updateInvestmentPrices
} from "../../services/investment";

const formatCurrency = (amount, currency) => {
    const locale = currency === "NGN" ? "en-NG" : "en-US";

    return new Intl.NumberFormat(locale, {
        style: "currency",
        currency: currency,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(amount);
};

const Investment = () => {

    const [investments, setInvestments] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    const [showDetailsDialog, setShowDetailsDialog] = useState(false);
    const [selectedInvestment, setSelectedInvestment] = useState(null);
    const [detailsLoading, setDetailsLoading] = useState(false);
    const [detailsError, setDetailsError] = useState(null);

    const [showCreateDialog, setShowCreateDialog] = useState(false);
    const [createLoading, setCreateLoading] = useState(null);
    const [createError, setCreateError] = useState(null);

    useEffect(() => {

        const fetchInvestments = async () => {
            try {
                setLoading(true);
                setError(null);

                const resp = await getInvestments();

                // Adjust this extraction to match your API response.
                const data = resp.data ?? resp;

                setInvestments(
                    Array.isArray(data)
                        ? data
                        : data.investments ?? []
                );

            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    error.message ||
                    "Investments could not be retrieved"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchInvestments();

    }, []);

    if (loading) {
        return (
            <main className="flex grow items-center justify-center">
                <p className="text-gray-500">
                    Loading your investments...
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

    const handleViewInvestment = async (id) => {
    try {
        setDetailsLoading(true);
        setDetailsError(null);
        setSelectedInvestment(null);
        setShowDetailsDialog(true);

        const response = await getInvestmentById(id);

        setSelectedInvestment(response.investment);

    } catch (error) {
        setDetailsError(
            error.response?.data?.message ||
            error.message ||
            "Investment details could not be retrieved"
        );
    } finally {
        setDetailsLoading(false);
    }

    
};

    const handleCreateInvestmentDialog = () => {
        setCreateError(null);
        setShowCreateDialog(true);
    }

    const handleCloseCreateDialog = () => {
        setShowCreateDialog(false);
    };

    
   const handleCreateInvestment = async (e) => {
    e.preventDefault();

    setCreateLoading(true);
    setCreateError(null);

    const formData = new FormData(e.currentTarget);

    const investmentData = {
        name: formData.get("name"),
        symbol: formData.get("symbol"),
        currency: formData.get("currency"),
        market: formData.get("market"),
        quantity: Number(formData.get("quantity")),
        costBasis: Number(formData.get("costBasis")),
        investmentType: formData.get("investmentType")
    };

    try {
        // First, create the investment.
        await createInvestment(investmentData);

        // Close the dialog because creation succeeded.
        setShowCreateDialog(false);

        // Next, attempt to update market prices.
        try {
            const priceResult = await updateInvestmentPrices();

            console.log("Price update result:", priceResult);

            if (priceResult.result.failed > 0) {
                console.warn("Some investment prices could not be updated.");
            }
        } catch (priceError) {
            console.error("Price update failed:", priceError);
        }

        // Finally, retrieve the latest investment records.
        const response = await getInvestments();
        const data = response.data ?? response;

        setInvestments(
            Array.isArray(data) ? data : data.investments ?? []
        );

    } catch (error) {
        setCreateError(
            error.response?.data?.message ||
            error.message ||
            "Investment could not be created"
        );
    } finally {
        setCreateLoading(false);
    }
};

    return (
        <main className="min-h-full bg-slate-50 p-4 sm:p-6 lg:p-8">

            {/* Page heading and button */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

                <div>
                    <h1 className="text-2xl sm:text-3xl
                        font-bold text-blue-950">
                        Investments
                    </h1>

                    <p className="text-gray-500 mt-2 text-sm">
                        Manage your registered investments
                    </p>
                </div>

                <button
                    type="button"
                    onClick={handleCreateInvestmentDialog}
                    className="w-full sm:w-auto px-6 py-3 bg-blue-900 text-white font-semibold rounded-lg hover:bg-blue-800 transition"
                >
                    + Create Investment
                </button>

            </div>

            {/* Investment table container */}
            <section 
            className="bg-white rounded-xl border border-gray-100 shadow-sm"
            >

                <div 
                className="p-5 sm:p-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">

                    <div>
                        <h2 className="text-xl font-bold
                            text-blue-950">
                            All Investments
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                            Your investment holdings
                        </p>
                    </div>

                    <p className="text-sm text-gray-500">
                        {investments.length} investment(s)
                    </p>

                </div>

                
            <div className="w-full overflow-x-auto">

                <table className="w-full min-w-[850px] border-collapse text-left">

                    <thead>
                        <tr className="bg-blue-950 text-white">
                            <th className="p-4 text-left">Symbol</th>
                            <th className="p-4 text-left">Investment Type</th>
                            <th className="p-4 text-left">Quantity</th>
                            <th className="p-4 text-left">Invested Amount</th>
                            <th className="p-4 text-left">Current Value</th>
                            <th className="p-4 text-left">Profit/Loss</th>
                        </tr>
                    </thead>

                    <tbody>
                        {investments.length > 0 ? (
                            investments.map((item) => {
                                const currentValue = item.quantity * item.currentPrice;
                                const profitLoss = currentValue - item.costBasis;

                                return (
                                    <tr
                                        key={item._id}
                                        className="border-b border-gray-200 hover:bg-gray-50"
                                    >
                                        <td className="p-4">
                                            <button
                                                type="button"
                                                onClick={() => handleViewInvestment(item._id)}
                                                className="font-semibold text-blue-800 hover:underline cursor-pointer"
                                            >
                                                {item.symbol}
                                            </button>
                                        </td>
                                        <td className="p-4">{item.investmentType}</td>
                                        <td className="p-4">{item.quantity}</td>

                                        <td className="p-4 whitespace-nowrap">
                                            {formatCurrency(item.costBasis, item.currency)}
                                        </td>

                                        <td className="p-4 whitespace-nowrap">
                                            {formatCurrency(currentValue, item.currency)}
                                        </td>

                                        <td className={`p-4 font-semibold whitespace-nowrap ${
                                            profitLoss > 0
                                                ? "text-green-600"
                                                : profitLoss < 0
                                                ? "text-red-600"
                                                : "text-gray-600"
                                        }`}>
                                            {profitLoss > 0 ? "+" : ""}
                                            {formatCurrency(profitLoss, item.currency)}
                                        </td>
                                    </tr>
                                );
                            })
                        ) : (
                            <tr>
                                <td colSpan="6" className="text-center py-12">
                                    <p className="text-gray-500">
                                        No investments found.
                                    </p>

                                    <p className="text-sm text-gray-400 mt-2">
                                        Create your first investment to get started.
                                    </p>
                                </td>
                            </tr>
                        )}
                    </tbody>

                </table>

            </div>

            </section>

            {showDetailsDialog && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

                    <div className="bg-white w-full max-w-2xl rounded-xl shadow-xl p-6">

                        <div className="flex justify-between items-center mb-6">

                            <h2 className="text-xl font-bold text-blue-950">
                                Investment Details
                            </h2>

                            <button
                                type="button"
                                onClick={() => setShowDetailsDialog(false)}
                                className="text-gray-500 hover:text-red-600 text-2xl"
                            >
                                &times;
                            </button>

                        </div>

                        {detailsLoading ? (
                            <p className="text-center py-10 text-gray-500">
                                Loading investment details...
                            </p>
                        ) : detailsError ? (
                            <p className="text-center py-10 text-red-600">
                                {detailsError}
                            </p>
                        ) : selectedInvestment && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                                <div>
                                    <p className="text-sm text-gray-500">Investment Name</p>
                                    <p className="font-semibold">
                                        {selectedInvestment.name}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">Symbol</p>
                                    <p className="font-semibold">
                                        {selectedInvestment.symbol}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">Investment Type</p>
                                    <p className="font-semibold">
                                        {selectedInvestment.investmentType}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">Market</p>
                                    <p className="font-semibold">
                                        {selectedInvestment.market}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">Currency</p>
                                    <p className="font-semibold">
                                        {selectedInvestment.currency}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">Quantity</p>
                                    <p className="font-semibold">
                                        {selectedInvestment.quantity}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">Current Price</p>
                                    <p className="font-semibold">
                                        {formatCurrency(
                                            selectedInvestment.currentPrice,
                                            selectedInvestment.currency
                                        )}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">Cost Basis</p>
                                    <p className="font-semibold">
                                        {formatCurrency(
                                            selectedInvestment.costBasis,
                                            selectedInvestment.currency
                                        )}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">
                                        Current Market Value
                                    </p>
                                    <p className="font-semibold">
                                        {formatCurrency(
                                            selectedInvestment.quantity *
                                            selectedInvestment.currentPrice,
                                            selectedInvestment.currency
                                        )}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">
                                        Unrealized Profit/Loss
                                    </p>

                                    <p className={`font-semibold ${
                                        (selectedInvestment.quantity *
                                        selectedInvestment.currentPrice -
                                        selectedInvestment.costBasis) > 0
                                            ? "text-green-600"
                                            : (selectedInvestment.quantity *
                                            selectedInvestment.currentPrice -
                                            selectedInvestment.costBasis) < 0
                                            ? "text-red-600"
                                            : "text-gray-600"
                                    }`}>
                                        {formatCurrency(
                                            selectedInvestment.quantity *
                                            selectedInvestment.currentPrice -
                                            selectedInvestment.costBasis,
                                            selectedInvestment.currency
                                        )}
                                    </p>
                                </div>

                            </div>
                        )}

                        <div className="flex justify-end mt-8">
                            <button
                                type="button"
                                onClick={() => setShowDetailsDialog(false)}
                                className="px-5 py-2 bg-blue-900 text-white
                                    rounded-lg hover:bg-blue-800"
                            >
                                Close
                            </button>
                        </div>

                    </div>
                </div>
            )}
            
            {showCreateDialog && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">

                    <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl">

                        {/* Dialog Header */}
                        <div className="bg-blue-950 px-6 py-5 rounded-t-2xl flex justify-between items-center">

                            <div>
                                <h2 className="text-xl sm:text-2xl font-bold text-white">
                                    Create Investment
                                </h2>

                                <p className="text-blue-200 text-sm mt-1">
                                    Add a new investment to your portfolio
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={handleCloseCreateDialog}
                                className="text-white text-2xl hover:text-red-300 transition"
                            >
                                &times;
                            </button>

                        </div>

                        {/* Dialog Body */}
                        <form onSubmit={handleCreateInvestment}>

                            <div className="p-6 sm:p-8">

                                <div className="mb-6">
                                    <h3 className="text-lg font-semibold text-blue-950">
                                        Investment Information
                                    </h3>

                                    <p className="text-sm text-gray-500 mt-1">
                                        Enter the details of the investment you want to register.
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                                    {/* Investment Name */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Investment Name
                                        </label>

                                        <input
                                            name="name"
                                            type="text"
                                            placeholder="e.g. Apple Inc."
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition"
                                        />
                                    </div>

                                    {/* Symbol */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Stock Symbol
                                        </label>

                                        <input
                                            name="symbol"
                                            type="text"
                                            placeholder="e.g. AAPL"
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition"
                                        />
                                    </div>

                                    {/* Investment Type */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Investment Type
                                        </label>

                                        <select
                                            name="investmentType"
                                            required
                                            defaultValue=""
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition"
                                        >
                                            <option value="" disabled>
                                                Select investment type
                                            </option>
                                            <option value="Stock">Stock</option>
                                            <option value="ETF">ETF</option>
                                        </select>
                                    </div>

                                    {/* Market */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Market
                                        </label>

                                        <input
                                            name="market"
                                            type="text"
                                            placeholder="e.g. NASDAQ"
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition"
                                        />
                                    </div>

                                    {/* Currency */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Currency
                                        </label>

                                        <select
                                            name="currency"
                                            required
                                            defaultValue=""
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition"
                                        >
                                            <option value="" disabled>
                                                Select currency
                                            </option>
                                            <option value="NGN">NGN - Nigerian Naira</option>
                                            <option value="USD">USD - US Dollar</option>
                                        </select>
                                    </div>

                                    {/* Quantity */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Quantity
                                        </label>

                                        <input
                                            name="quantity"
                                            type="number"
                                            min="0.000001"
                                            step="any"
                                            placeholder="Enter quantity"
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition"
                                        />
                                    </div>

                                    {/* Cost Basis */}
                                    <div className="sm:col-span-2">
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Total Invested Amount
                                        </label>

                                        <input
                                            name="costBasis"
                                            type="number"
                                            min="0"
                                            step="any"
                                            placeholder="Enter total amount invested"
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition"
                                        />

                                        <p className="text-xs text-gray-400 mt-2">
                                            Enter the total amount spent purchasing this investment.
                                        </p>
                                    </div>

                                </div>

                                {/* Error Message */}
                                {createError && (
                                    <div className="mt-5 p-3 bg-red-50 border border-red-200 rounded-lg">
                                        <p className="text-sm text-red-600">
                                            {createError}
                                        </p>
                                    </div>
                                )}

                            </div>

                            {/* Dialog Footer */}
                            <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 px-6 sm:px-8 py-5 bg-gray-50 border-t border-gray-100 rounded-b-2xl">

                                <button
                                    type="button"
                                    onClick={handleCloseCreateDialog}
                                    disabled={createLoading}
                                    className="w-full sm:w-auto px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-100 transition disabled:opacity-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={createLoading}
                                    className="w-full sm:w-auto px-6 py-3 bg-blue-950 text-white font-semibold rounded-lg hover:bg-blue-800 transition disabled:opacity-50"
                                >
                                    {createLoading ? "Creating..." : "+ Create Investment"}
                                </button>

                            </div>

                        </form>

                    </div>
                </div>
            )}
        </main>
    );
};

export default Investment;
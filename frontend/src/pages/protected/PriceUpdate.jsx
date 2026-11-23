import { useState } from "react";
import { updateInvestmentPrices } from "../../services/investment.js";

const PriceUpdate = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [updateResult, setUpdateResult] = useState(null);

    const handlePriceUpdate = async () => {
        setLoading(true);
        setError(null);
        setUpdateResult(null);

        try {
            const response = await updateInvestmentPrices();

            setUpdateResult(response);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to update investment prices"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="bg-white p-6 rounded-xl">

            <div>
                <h2 className="text-3xl text-orange-400 font-bold">
                    Update Investment Prices
                </h2>

                <p className="text-gray-600 mt-2">
                    Retrieve the latest available market prices for your investments.
                </p>
            </div>

            <div className="mt-8">
                <button
                    type="button"
                    onClick={handlePriceUpdate}
                    disabled={loading}
                    className="bg-blue-950 hover:bg-blue-800 text-white font-semibold px-6 py-3 rounded-xl disabled:opacity-50"
                >
                    {loading ? "Updating prices..." : "Update Prices"}
                </button>
            </div>

            {error && (
                <div className="mt-6 p-4 bg-red-50 text-red-700 rounded-lg">
                    {error}
                </div>
            )}

            {updateResult && (
                <div className="mt-6 border rounded-xl p-5">

                    <h3 className="text-xl font-bold text-blue-950">
                        {updateResult.message}
                    </h3>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-5">

                        <div className="bg-gray-50 p-4 rounded-lg">
                            <p className="text-gray-500">Total</p>
                            <p className="text-2xl font-bold">
                                {updateResult.result.total}
                            </p>
                        </div>

                        <div className="bg-green-50 p-4 rounded-lg">
                            <p className="text-gray-500">Updated</p>
                            <p className="text-2xl font-bold text-green-700">
                                {updateResult.result.updated}
                            </p>
                        </div>

                        <div className="bg-yellow-50 p-4 rounded-lg">
                            <p className="text-gray-500">Skipped</p>
                            <p className="text-2xl font-bold text-yellow-700">
                                {updateResult.result.skipped}
                            </p>
                        </div>

                        <div className="bg-red-50 p-4 rounded-lg">
                            <p className="text-gray-500">Failed</p>
                            <p className="text-2xl font-bold text-red-700">
                                {updateResult.result.failed}
                            </p>
                        </div>

                    </div>

                    {updateResult.result.results?.length > 0 && (
                        <div className="mt-6 overflow-x-auto">
                            <h4 className="font-semibold text-blue-950 mb-3">
                                Investment Update Details
                            </h4>

                            <table className="w-full min-w-[600px] text-left">
                                <thead>
                                    <tr className="bg-orange-600 text-white">
                                        <th className="p-3">Symbol</th>
                                        <th className="p-3">Status</th>
                                        <th className="p-3">Price</th>
                                        <th className="p-3">Reason</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {updateResult.result.results.map((item, index) => (
                                        <tr key={`${item.symbol}-${index}`} className="border-b">
                                            <td className="p-3">{item.symbol}</td>
                                            <td className="p-3">{item.status}</td>
                                            <td className="p-3">
                                                {item.price ?? "—"}
                                            </td>
                                            <td className="p-3">
                                                {item.reason ?? "—"}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                </div>
            )}

        </main>
    );
};

export default PriceUpdate;

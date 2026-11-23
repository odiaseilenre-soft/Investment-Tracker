import { 
  useState, 
  useEffect 
} from "react";

import { 
  getUserTransactions,
  createTransaction 
} from "../../services/transaction";
import { FaPlus } from 'react-icons/fa';

import { getInvestments } from "../../services/investment";

function Transaction() {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [transaction, setTransaction] = useState({
    count: 0,
    transactions: []
  });

  const [create, setCreate] = useState();
  const [transactionDialog, setTransactionDialog] = useState(false);
  const [createTransactionErr, setCreateTransactionErr] = useState(null);
  const [transactionLoading, setTransactionLoading] = useState(false);

  const [investments, setInvestments] = useState();

  useEffect(() => {
    const fetchData = async () => {
        setError(null);
        setLoading(true);

        try {
            const [transactionResponse, investmentResponse] =
                await Promise.all([
                    getUserTransactions(),
                    getInvestments()
                ]);

            setTransaction({
                count: transactionResponse.count,
                transactions: transactionResponse.transactions
            });

            const investmentData = Array.isArray(investmentResponse)
                ? investmentResponse
                : investmentResponse.investments ?? [];

            setInvestments(investmentData);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                error.message ||
                "Unable to retrieve transactions and investments"
            );
        } finally {
            setLoading(false);
        }
    };

    fetchData();
}, []);

  if (loading) {
    return (
      <main className="flex items-center justify-center text-2xl ">
        <p>Transactions is loading...</p>
      </main>
    )
  }

  if (error) {
    return (
      <main className="flex items-center justify-center text-2xl ">
        {error}
      </main>
    )
  }

  const handleCreateTransaction = () => {
    setCreateTransactionErr(null);
    setTransactionDialog(true)
  }

  const handleClosetransactionDialog = () => {
    setTransactionDialog(false);
  }

  const handleTransaction = async (e) => {
    e.preventDefault();

    setTransactionLoading(true);
    setCreateTransactionErr(null);

    const formData = new FormData(e.currentTarget);

    const transactionData = {
        investmentId: formData.get("investmentId"),
        type: formData.get("type"),
        quantity: Number(formData.get("quantity")),
        price: Number(formData.get("price"))
    };

    try {
        await createTransaction(transactionData);

        // Retrieve the updated transaction list
        const response = await getUserTransactions();

        setTransaction({
            count: response.count,
            transactions: response.transactions
        });

        setTransactionDialog(false);

    } catch (err) {
        setCreateTransactionErr(
            err.response?.data?.message ||
            err.message ||
            "Transaction failed!"
        );
    } finally {
        setTransactionLoading(false);
    }
};

  return (
   <main className="bg-white p-6">
    <div className="flex flex-col sm:flex-row justify-between gap-5">
      <div>
        <h2 className="text-3xl text-orange-400 font-bold">
          Transactions
        </h2>

        <p>
          View and create transactions here
        </p>
      </div>
      <div>
        <button
          onClick={handleCreateTransaction}
          type="button"
          className="flex items-center justify-center gap-2 bg-blue-950 border hover:bg-blue-600 px-6 py-3 rounded-xl text-white font-semibold transition-all"
        >
          <FaPlus size={16} />
          Create Transaction
          </button>
      </div>
    </div>
    <div className="pt-4 overflow-auto">
      <table className="w-full min-w-[850px] border-collapse text-left">
        <thead >
          <tr className="bg-orange-600 text-xl text-left text-white">
            <th className="p-4 text-left">Symbol</th>
            <th className="p-4 text-left">Transaction Type</th>
            <th className="p-4 text-left">Quantity</th>
            <th className="p-4 text-left">Price</th>
            <th className="p-4 text-left">Invested Amount</th>
            <th className="p-4 text-left">Date</th>
          </tr>
        </thead>
       <tbody>
          {transaction.transactions.length > 0 ? (
              transaction.transactions.map((item) => (
                  <tr key={item._id} className="border-b hover:bg-gray-50 text-blue-950">
                      <td className="p-4">
                          {item.investment?.symbol ?? "—"}
                      </td>
                      <td className="p-4">{item.type}</td>
                      <td className="p-4">{item.quantity}</td>
                      <td className="p-4">{item.price}</td>
                      <td className="p-4">{item.investedAmount}</td>
                      <td className="p-4">
                          {new Date(item.date).toLocaleDateString()}
                      </td>
                  </tr>
              ))
          ) : (
              <tr>
                  <td colSpan={6} className="text-center py-12 text-gray-500">
                      You have not recorded any transactions yet.
                  </td>
              </tr>
          )}
      </tbody>
      </table>
    </div>
        {transactionDialog && (
    <section className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
        <div className="w-full max-w-xl bg-white border rounded-2xl p-6">

            <h2 className="text-blue-950 text-2xl font-bold">
                Create Transaction
            </h2>

            {createTransactionErr && (
                <p className="mt-3 text-red-600">
                    {createTransactionErr}
                </p>
            )}

            <form onSubmit={handleTransaction}>

                {/* Investment selection */}
                <div className="mt-4">
                    <label htmlFor="investmentId" className="block mb-2">
                        Select Investment
                    </label>

                    <select
                        name="investmentId"
                        id="investmentId"
                        required
                        defaultValue=""
                        className="w-full border px-4 py-3 rounded-xl"
                    >
                        <option value="" disabled>
                            Select a share or ETF
                        </option>

                        {investments.map((investment) => (
                            <option
                                key={investment._id}
                                value={investment._id}
                            >
                                {investment.symbol} - {investment.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Transaction type */}
                <div className="mt-4">
                    <label htmlFor="type" className="block mb-2">
                        Transaction Type
                    </label>

                    <select
                        name="type"
                        id="type"
                        required
                        defaultValue=""
                        className="w-full border px-4 py-3 rounded-xl"
                    >
                        <option value="" disabled>
                            Select transaction type
                        </option>
                        <option value="BUY">Buy</option>
                        <option value="SELL">Sell</option>
                    </select>
                </div>

                {/* Quantity */}
                <div className="mt-4">
                    <label htmlFor="quantity" className="block mb-2">
                        Quantity
                    </label>

                    <input
                        name="quantity"
                        id="quantity"
                        type="number"
                        min="0.000001"
                        step="any"
                        required
                        placeholder="Enter quantity"
                        className="w-full border px-4 py-3 rounded-xl"
                    />
                </div>

                {/* Price */}
                <div className="mt-4">
                    <label htmlFor="price" className="block mb-2">
                        Price per unit
                    </label>

                    <input
                        name="price"
                        id="price"
                        type="number"
                        min="0.000001"
                        step="any"
                        required
                        placeholder="Enter price per unit"
                        className="w-full border px-4 py-3 rounded-xl"
                    />
                </div>

                {/* Buttons */}
                <div className="my-6 flex justify-end gap-3">

                    <button
                        type="button"
                        onClick={handleClosetransactionDialog}
                        disabled={transactionLoading}
                        className="px-6 py-3 rounded-xl bg-orange-800 text-white"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={transactionLoading || investments.length === 0}
                        className="px-6 py-3 rounded-xl text-white bg-blue-950 disabled:opacity-50"
                    >
                        {transactionLoading ? "Creating..." : "Create"}
                    </button>

                </div>
            </form>
        </div>
    </section>
)}
   </main>
  )
}

export default Transaction
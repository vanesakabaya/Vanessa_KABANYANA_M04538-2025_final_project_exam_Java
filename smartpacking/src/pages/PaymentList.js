import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function PaymentList() {
  const [payments, setPayments] = useState([]);

  const fetchPayments = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/payments");
      setPayments(res.data);
    } catch (err) {
      console.error("Error fetching payments:", err);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this payment?")) return;
    try {
      await axios.delete(`http://localhost:8080/api/payments/${id}`);
      alert("Payment deleted!");
      fetchPayments();
    } catch (error) {
      console.error("Error deleting payment:", error);
    }
  };

  return (
    <div className="max-w-6xl mx-auto bg-white p-6 rounded-xl shadow-md mt-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-blue-700">Payments</h2>
        <Link
          to="/dashboard/payments/new"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          + Add Payment
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-200 rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">#</th>
              <th className="p-2 border">Transaction ID</th>
              <th className="p-2 border">Amount</th>
              <th className="p-2 border">Method</th>
              <th className="p-2 border">Status</th>
              <th className="p-2 border">Date</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p, i) => (
              <tr key={p.id} className="text-center hover:bg-gray-50">
                <td className="border p-2">{i + 1}</td>
                <td className="border p-2">{p.transactionId}</td>
                <td className="border p-2">{p.amount}</td>
                <td className="border p-2">{p.paymentMethod}</td>
                <td
                  className={`border p-2 font-semibold ${
                    p.status === "SUCCESS"
                      ? "text-green-600"
                      : p.status === "FAILED"
                      ? "text-red-600"
                      : "text-gray-600"
                  }`}
                >
                  {p.status}
                </td>
                <td className="border p-2">
                  {new Date(p.paymentDate).toLocaleString()}
                </td>
                <td className="border p-2 space-x-2">
                  <Link
                    to={`/dashboard/payments/edit/${p.id}`}
                    className="bg-yellow-400 text-white px-2 py-1 rounded hover:bg-yellow-500"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

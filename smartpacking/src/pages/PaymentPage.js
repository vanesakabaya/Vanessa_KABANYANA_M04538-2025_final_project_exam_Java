import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams} from "react-router-dom";

export default function PaymentForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [payment, setPayment] = useState({
    transactionId: "",
    bookingId: "",
    userId: "",
    amount: "",
    paymentMethod: "CASH",
    status: "PENDING",
    paymentDate: "",
    receiptUrl: "",
    description: "",
  });

  const isEdit = Boolean(id);

  // Fetch existing payment for editing
  useEffect(() => {
    if (isEdit) {
      axios
        .get(`http://localhost:8080/api/payments/${id}`)
        .then((res) => setPayment(res.data))
        .catch((err) => console.error("Error loading payment:", err));
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPayment({ ...payment, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) {
        await axios.put(`http://localhost:8080/api/payments/${id}`, payment);
        alert("Payment updated successfully!");
      } else {
        await axios.post("http://localhost:8080/api/payments", payment);
        alert("Payment created successfully!");
      }
      navigate("/dashboard/payments");
    } catch (error) {
      console.error("Error saving payment:", error);
      alert("Failed to save payment!");
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow-md mt-6">
      <h2 className="text-2xl font-bold text-blue-700 mb-4">
        {isEdit ? "Edit Payment" : "Add Payment"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-medium">Transaction ID</label>
          <input
            name="transactionId"
            value={payment.transactionId}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-medium">Booking ID</label>
            <input
              name="bookingId"
              value={payment.bookingId}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2"
              required
            />
          </div>

          <div>
            <label className="block font-medium">User ID</label>
            <input
              name="userId"
              value={payment.userId}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2"
              required
            />
          </div>
        </div>

        <div>
          <label className="block font-medium">Amount</label>
          <input
            type="number"
            name="amount"
            value={payment.amount}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-medium">Payment Method</label>
            <select
              name="paymentMethod"
              value={payment.paymentMethod}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2"
            >
              <option>CASH</option>
              <option>CREDIT_CARD</option>
              <option>DEBIT_CARD</option>
              <option>UPI</option>
              <option>WALLET</option>
            </select>
          </div>

          <div>
            <label className="block font-medium">Status</label>
            <select
              name="status"
              value={payment.status}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2"
            >
              <option>PENDING</option>
              <option>SUCCESS</option>
              <option>FAILED</option>
              <option>REFUNDED</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block font-medium">Payment Date</label>
          <input
            type="datetime-local"
            name="paymentDate"
            value={payment.paymentDate}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block font-medium">Receipt URL</label>
          <input
            name="receiptUrl"
            value={payment.receiptUrl}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block font-medium">Description</label>
          <textarea
            name="description"
            value={payment.description}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          {isEdit ? "Update Payment" : "Save Payment"}
        </button>
      </form>
    </div>
  );
}

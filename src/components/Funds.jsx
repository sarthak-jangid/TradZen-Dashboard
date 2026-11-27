import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { API_BASE_URL } from "../api";
import { fetchFunds } from "../features/portfolio/portfolioSlice";
import "./Funds.css";

const Funds = ({ userName }) => {
  const dispatch = useDispatch();
  const { funds, status, errors } = useSelector((state) => state.portfolio);
  const user = useSelector((state) => state.auth.user);
  const [amount, setAmount] = useState("");

  useEffect(() => {
    dispatch(fetchFunds());
  }, [dispatch]);

  //  Razorpay Payment Handler
  const handleAddFunds = async () => {
    if (!amount || isNaN(amount) || amount <= 0) {
      alert("Enter a valid amount");
      return;
    }

    try {
      const { data: keyData } = await axios.get(
        `${API_BASE_URL}/api/payments/get-razorpay-key`,
        {
          withCredentials: true, // important for sending cookies
        }
      );

      const { data } = await axios.post(
        `${API_BASE_URL}/api/payments/create-order`,
        { amount: Number(amount) }, // always convert to number
        { withCredentials: true }
      );

      // console.log(data.order.amount); // log to check structure
      const order = data.order;

      const options = {
        key: keyData.key,
        amount: order.amount,
        currency: "INR",
        name: "TradZen",
        description: "Add Funds",
        order_id: order.id,
        handler: async function () {
          try {
            await axios.post(
              `${API_BASE_URL}/api/payments/update-funds`,
              { amount: Number(amount) },
              {
                withCredentials: true, //  This sends cookies with the request
              }
            );

            dispatch(fetchFunds());
            setAmount("");
          } catch (error) {
            const message =
              error.response?.data?.message ||
              "Payment succeeded but fund update failed.";
            alert(message);
          }
        },

        prefill: {
          name: userName || user?.username || "User",
          email: user?.email || "",
        },
        theme: {
          color: "#3399cc",
        },
      };

      const razor = new window.Razorpay(options);
      razor.open();
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Something went wrong during payment."
      );
    }
  };

  const handleWithdrawFunds = async () => {
    if (!amount || isNaN(amount) || amount <= 0) {
      alert("Enter a valid amount");
      return;
    }

    if (amount > funds.availableCash) {
      alert("Insufficient funds to withdraw.");
      return;
    }

    try {
      await axios.post(
        `${API_BASE_URL}/api/funds/withdraw`,
        { amount: Number(amount) },
        { withCredentials: true }
      );

      alert("Funds withdrawn successfully!");
      dispatch(fetchFunds());
      setAmount("");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to withdraw funds.");
    }
  };

  if (status.funds === "loading" || status.funds === "idle") {
    return <p>Loading fund data...</p>;
  }
  if (status.funds === "failed") {
    return (
      <div role="alert">
        <p>{errors.funds}</p>
        <button onClick={() => dispatch(fetchFunds())}>Try again</button>
      </div>
    );
  }
  if (!funds) return <p>Fund data is unavailable.</p>;

  return (
    <div className="funds-container">
      <div className="funds-header">
        <p className="headline">Instant, zero-cost fund transfers with UPI</p>
        <div className="funds-actions">
          <input
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <button onClick={handleAddFunds} className="btn green">
            Add Funds
          </button>
          <button onClick={handleWithdrawFunds} className="btn blue">
            Withdraw
          </button>
        </div>
      </div>

      <div className="funds-card">
        <h2>Equity Funds Summary</h2>
        <p>
          Available margin is shown as 90% of deposits in this demo. Buy orders
          are checked against available cash.
        </p>
        <div className="funds-grid">
          <FundItem
            label="Available Margin"
            value={`₹${funds.availableMargin.toFixed(2)}`}
            highlight
          />
          <FundItem label="Used Margin" value={`₹${funds.usedMargin.toFixed(2)}`} />
          <FundItem label="Available Cash" value={`₹${funds.availableCash.toFixed(2)}`} />
          <FundItem
            label="Opening Balance"
            value={`₹${funds.openingBalance}`}
          />
          <FundItem label="Payin" value={`₹${funds.payin}`} />
        </div>  
      </div>
    </div>
  );
};

const FundItem = ({ label, value, highlight }) => (
  <div className={`fund-item ${highlight ? "highlight" : ""}`}>
    <p className="label">{label}</p>
    <p className="value">{value}</p>
  </div>
);

export default Funds;

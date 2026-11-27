import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchFunds, fetchHoldings } from "../features/portfolio/portfolioSlice";
import "./Summary.css";

const Summary = ({ userName }) => {
  const dispatch = useDispatch();
  const { holdings: allHoldings, funds, status, errors } = useSelector(
    (state) => state.portfolio
  );

  useEffect(() => {
    dispatch(fetchHoldings());
    dispatch(fetchFunds());
  }, [dispatch]);

  if (status.funds === "loading" || status.funds === "idle") {
    return <p>Loading portfolio summary...</p>;
  }
  if (status.funds === "failed") {
    return <p role="alert">{errors.funds}</p>;
  }
  if (!funds) return <p>Portfolio fund data is unavailable.</p>;

  // console.log(funds.availableMargin); // safe now

  let totalInvestment = 0;
  let totalCurrentValue = 0;
  allHoldings.forEach((stock) => {
    totalInvestment += (stock.avg ?? 0) * (stock.qty ?? 0);
    totalCurrentValue += (stock.price ?? 0) * (stock.qty ?? 0);
  });

  const totalPL = totalCurrentValue - totalInvestment;
  const totalPLPercent =
    totalInvestment > 0
      ? ((totalPL / totalInvestment) * 100).toFixed(2)
      : "0.00";

  return (
    <div className="summary-wrapper">
      <header className="summary-header">
        <h1>
          Welcome back, <span>{userName}</span> 👋
        </h1>
        <p>Here is your portfolio performance summary.</p>
      </header>

      <section className="summary-section">
        <h2>Equity Overview</h2>
        <div className="summary-card">
          <div className="summary-card-top">
            <div>
              <h3>₹{funds.availableMargin.toFixed(2)}</h3>
              <p className="sub">Margin Available</p>
            </div>
            <div>
              <h3>₹{funds.usedMargin.toFixed(2)}</h3>
              <p className="sub">Margins Used</p>
            </div>
            <div>
              <h3>₹{funds.openingBalance}</h3>
              <p className="sub">Opening Balance</p>
            </div>
          </div>
        </div>
      </section>

      <section className="summary-section">
        <h2>
          Holdings Summary{" "}
          <span className="small">({allHoldings.length} stocks)</span>
        </h2>
        <div className="summary-card">
          <div className="summary-card-top">
            <div>
              <h3 className={totalPL >= 0 ? "profit" : "loss"}>
                ₹{(totalPL / 1000).toFixed(2)}k
              </h3>
              <p className="sub">
                Total P&amp;L{" "}
                <span className="percent">({totalPLPercent}%)</span>
              </p>
            </div>
            <div>
              <h3>
                ₹
                {(totalCurrentValue / 1000).toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
                k
              </h3>
              <p className="sub">Current Value</p>
            </div>
            <div>
              <h3>
                ₹
                {(totalInvestment / 1000).toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
                k
              </h3>
              <p className="sub">Total Investment</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="summary-footer">
        <p>Updated in real-time based on your latest holdings.</p>
      </footer>
    </div>
  );
};

export default Summary;

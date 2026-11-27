import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { useLocation } from "react-router-dom";
import Apps from "./Apps";
import Funds from "./Funds";
import Holdings from "./Holdings";
import Orders from "./Orders";
import Positions from "./Positions";
import Summary from "./Summary";
import WatchList from "./WatchList";
import { useSelector } from "react-redux";
import BuyActionWindow from "./BuyActionWindow";
import SellActionWindow from "./SellActionWindow";

const Dashboard = ({ userName }) => {
  const trading = useSelector((state) => state.trading);
  const location = useLocation();
  const [isWatchlistOpen, setIsWatchlistOpen] = useState(false);

  useEffect(() => {
    setIsWatchlistOpen(false);
  }, [location.pathname]);

  return (
    <div className="dashboard-container">
      <div className="mobile-dashboard-toolbar">
        <button
          type="button"
          className="mobile-watchlist-toggle"
          aria-expanded={isWatchlistOpen}
          aria-controls="market-watch-drawer"
          onClick={() => setIsWatchlistOpen(true)}
        >
          Market watch
        </button>
      </div>
      {isWatchlistOpen && (
        <button
          type="button"
          className="mobile-watchlist-backdrop"
          aria-label="Close market watch"
          onClick={() => setIsWatchlistOpen(false)}
        />
      )}
      <aside
        className={`watchlist-sidebar${isWatchlistOpen ? " watchlist-sidebar-open" : ""}`}
        id="market-watch-drawer"
      >
        <div className="watchlist-drawer-header">
          <strong>Market watch</strong>
          <button
            type="button"
            className="watchlist-drawer-close"
            onClick={() => setIsWatchlistOpen(false)}
          >
            Close
          </button>
        </div>
        <WatchList />
      </aside>
      <div className="content">
        <Routes>
          <Route path="/" element={<Summary userName={userName} />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/holdings" element={<Holdings />} />
          <Route path="/positions" element={<Positions />} />
          <Route path="/funds" element={<Funds userName={userName} />} />
          <Route path="/apps" element={<Apps />} />
        </Routes>
      </div>
      {trading.buyWindowOpen && (
        <BuyActionWindow
          uid={trading.selectedStockUID}
          stock={trading.selectedStock}
        />
      )}
      {trading.sellWindowOpen && (
        <SellActionWindow
          uid={trading.selectedStockUID}
          stock={trading.selectedStock}
        />
      )}
    </div>
  );
};

export default Dashboard;

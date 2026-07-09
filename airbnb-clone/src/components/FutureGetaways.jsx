import { useState } from "react";
import futureGetaways from "../data/futureGetaways";
import "./FutureGetaways.css";

const FutureGetaways = () => {
  const [activeTab, setActiveTab] = useState(1);

  const selectedTab = futureGetaways.find((tab) => tab.id === activeTab);

  return (
    <section className="future-getaways">
      <h2>Inspiration for future getaways</h2>

      <div className="tabs-container">
        {futureGetaways.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={activeTab === tab.id ? "active-tab" : ""}
          >
            {tab.name}
          </button>
        ))}
      </div>

      <div className="tab-content">
        {selectedTab.content.map((item, index) => (
          <div key={index} className="destination-item">
            <h4>{item.place}</h4>

            <span>{item.province}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FutureGetaways;

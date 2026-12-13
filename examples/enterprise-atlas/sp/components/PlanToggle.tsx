"use client";
import { useState } from "react";

export function PlanToggle({ starter, pro }: { starter: number; pro: number }) {
  const [annual, setAnnual] = useState(true);
  const starterShown = annual ? Math.floor(starter * 10 / 12) : starter;
  const proShown = annual ? Math.floor(pro * 10 / 12) : pro;
  return (
    <div className="atlas-card">
      <button type="button" onClick={() => setAnnual(!annual)}>
        {annual ? "Switch to Monthly Billing" : "Switch to Annual Billing (Save 17%)"}
      </button>
      <div className="atlas-grid">
        <div className="atlas-card"><h3>Starter</h3><p>${starterShown}/mo</p></div>
        <div className="atlas-card"><h3>Pro</h3><p>${proShown}/mo</p></div>
      </div>
    </div>
  );
}

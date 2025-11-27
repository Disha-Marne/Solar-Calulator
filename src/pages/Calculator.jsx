import React, { useState } from "react";
import "./Calculator.css";
import solarHouse from "../pics/homehouse.png"; // ✅ update with your actual image path

const Calculator = () => {
  // --- Input States ---
  const [unitsUsed, setUnitsUsed] = useState('');
  const [billAmount, setBillAmount] = useState('');
  const [roofSize, setRoofSize] = useState('');
  const [roofType, setRoofType] = useState('');

  // --- Output States ---
  const [results, setResults] = useState({
    systemSize: '--',
    roi: '--',
    panels: '--',
    saving: '--',
    investment: '--',
  });

  const [error, setError] = useState('');

  // --- Reset Inputs ---
  const clearInputs = () => {
    setUnitsUsed('');
    setBillAmount('');
    setRoofSize('');
    setRoofType('');
    setError('');
    setResults({
      systemSize: '--',
      roi: '--',
      panels: '--',
      saving: '--',
      investment: '--',
    });
  };

  // --- Core Calculation ---
  const calculateSolar = () => {
    setError('');
    const u = parseFloat(unitsUsed); // monthly units
    const b = parseFloat(billAmount); // monthly bill ₹
    const r = parseFloat(roofSize); // roof area sq.ft

    // Validate
    if (isNaN(u) || u <= 0 || isNaN(b) || b <= 0 || isNaN(r) || r <= 0 || !roofType) {
        setError("Please fill in all fields with positive numbers and select a roof type.");
        setResults({ systemSize: '--', roi: '--', panels: '--', saving: '--', investment: '--' });
        return;
    }

    // --- Constants ---
    const COST_PER_KW_FLAT = 60000; // ₹50,000 per kW
    const COST_PER_KW_PITCHED = 60000; // ₹55,000 per kW
    const COST_PER_KW_TERRACE = 60000; // ₹52,000 per kW
    const PANEL_WATTAGE = 550; // 400W panel
    const PANEL_SIZE_SQFT = 28; // each panel needs ~20 sq.ft

    // --- Step 1: System Size Formula ---
    // UPDATED FORMULA: Uses 120 units per kW as the basis
    const systemSize_kW = u / 120;

    // --- Step 2: Panels Required ---
    const panelsRequired = Math.ceil((systemSize_kW * 1000) / PANEL_WATTAGE);
    const roofAreaRequired = panelsRequired * PANEL_SIZE_SQFT;

    // --- Step 3: Roof Feasibility ---
    if (roofAreaRequired > r) {
        setError(`Not enough roof space! Need ~${Math.ceil(roofAreaRequired)} sq.ft for ${panelsRequired} panels.`);
        setResults({ systemSize: systemSize_kW.toFixed(2), roi: '--', panels: panelsRequired, saving: '--', investment: '--' });
        return;
    }

    // --- Step 4: Cost per kW ---
    let costPerkW = COST_PER_KW_FLAT;
    if (roofType === "pitched") costPerkW = COST_PER_KW_PITCHED;
    else if (roofType === "terrace") costPerkW = COST_PER_KW_TERRACE;

    // --- Step 5: System Amount ---
    const systemAmount = systemSize_kW * costPerkW;

    // --- Step 6: ROI ---
    // ROI = System Amount / (Monthly Bill × 12)
    const roiYears = (systemAmount / (b * 12)).toFixed(1);

    // --- Step 7: Annual Savings ---
    const annualSaving = Math.round(b * 12);

    // --- Step 8: Update Results ---
    setResults({
        systemSize: `${systemSize_kW.toFixed(2)} kW`,
        investment: `₹${systemAmount.toLocaleString("en-IN")}`,
        roi: `${roiYears} years`,
        panels: panelsRequired,
        saving: `₹${annualSaving.toLocaleString("en-IN")}`,
    });
};

  return (
    <div className="home-page">
      {/* ---------- HERO SECTION ---------- */}
      <section
        className="hero-section"
        style={{ backgroundImage: `url(${solarHouse})` }}
      >
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Power Your Future with Solar Energy</h1>
          <p>Clean, affordable, and sustainable energy for every home and business.</p>
        </div>
      </section>

      {/* ---------- CALCULATOR SECTION ---------- */}
      <section id="calculator" className="calculator-hero-overlay">
        <div className="calculator-card">
          {/* Left Side: Inputs */}
          <div className="calculator-left">
            <h2>Solar Calculator</h2>
            <div className="calc-input-group">
              <input
                type="number"
                placeholder="Monthly Units (kWh)"
                className="calc-input"
                value={unitsUsed}
                onChange={(e) => setUnitsUsed(e.target.value)}
                min="0"
              />
              <input
                type="number"
                placeholder="Monthly Bill (₹)"
                className="calc-input"
                value={billAmount}
                onChange={(e) => setBillAmount(e.target.value)}
                min="0"
              />
              <input
                type="number"
                placeholder="Roof Area (sq. ft)"
                className="calc-input"
                value={roofSize}
                onChange={(e) => setRoofSize(e.target.value)}
                min="0"
              />
              <select
                className="calc-input"
                value={roofType}
                onChange={(e) => setRoofType(e.target.value)}
              >
                <option value="" disabled>Select Roof Type</option>
                <option value="flat">Flat Roof</option>
                <option value="pitched">Pitched Roof</option>
                <option value="terrace">Terrace</option>
              </select>

              <div className="calc-btn-container">
                <button className="calc-btn" onClick={calculateSolar}>Start Calculation</button>
                <button className="clear-btn" onClick={clearInputs}>Clear</button>
              </div>
            </div>

            {/* Error Display */}
            {error && (
              <p style={{ color: "red", textAlign: "center", marginTop: "1rem", fontWeight: "600" }}>
                {error}
              </p>
            )}
          </div>

          {/* Right Side: Results */}
          <div className="calculator-right">
            <div className="result-item">
              System Size (kW): <span className="result-value">{results.systemSize}</span>
            </div>
            <div className="result-item">
              Initial Investment: <span className="result-value">{results.investment}</span>
            </div>
            <div className="result-item">
              ROI (Years): <span className="result-value">{results.roi}</span>
            </div>
            <div className="result-item">
              No. of Panels: <span className="result-value">{results.panels}</span>
            </div>
            <div className="result-item">
              Annual Saving: <span className="result-value">{results.saving}</span>
            </div>
          </div>
        </div>

      </section>
    </div>
  );
};

export default Calculator;

import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  Calculator as CalculatorIcon,
  Home,
  Percent,
  Calendar,
  MapPin,
  ClipboardCheck,
  BadgeIndianRupee,
  CreditCard,
  Wallet,
  TrendingUp,
  Leaf,
  Clock,
  ArrowRight,
  ChevronDown,
  Check,
} from "lucide-react";
import "./Calculator.css";

const LOAN_TENURES = [
  { value: 5, label: "5 Years", sub: "Fast payoff" },
  { value: 10, label: "10 Years", sub: "Balanced" },
  { value: 15, label: "15 Years", sub: "Popular" },
  { value: 20, label: "20 Years", sub: "Standard" },
  { value: 25, label: "25 Years", sub: "Lower EMI" },
  { value: 30, label: "30 Years", sub: "Max stretch" },
];

const formatINR = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(Math.round(Number.isFinite(amount) ? amount : 0));
};

const calculateMonthlyEMI = (principal, annualRate, years) => {
  if (principal <= 0 || years <= 0) return 0;
  const months = years * 12;
  if (annualRate <= 0) return principal / months;
  const monthlyRate = annualRate / 12 / 100;
  const factor = Math.pow(1 + monthlyRate, months);
  return (principal * monthlyRate * factor) / (factor - 1);
};

const Calculator = ({ onBookConsultation }) => {
  const [propertyPriceInput, setPropertyPriceInput] = useState("5000000");
  const [interestRate, setInterestRate] = useState("8.5");
  const [loanTenure, setLoanTenure] = useState(20);
  const [city, setCity] = useState("Bhubaneswar, Odisha");
  const [isUpdating, setIsUpdating] = useState(false);
  const [tenureOpen, setTenureOpen] = useState(false);

  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setTenureOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setTenureOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const selectedTenure = useMemo(
    () =>
      LOAN_TENURES.find((item) => item.value === loanTenure) || LOAN_TENURES[3],
    [loanTenure]
  );

  const estimate = useMemo(() => {
    const parsedPrice = Math.max(0, parseFloat(propertyPriceInput) || 0);
    const parsedRate = Math.min(Math.max(parseFloat(interestRate) || 0, 0), 30);
    // Standard 80% LTV home loan financing (20% down payment)
    const loanAmount = Math.round(parsedPrice * 0.8);
    const monthlyEMI = calculateMonthlyEMI(loanAmount, parsedRate, loanTenure);

    // Approx. monthly savings compared to a +1.25% standard higher market rate
    const higherMarketEMI = calculateMonthlyEMI(
      loanAmount,
      parsedRate + 1.25,
      loanTenure
    );
    const monthlySavings = Math.max(0, higherMarketEMI - monthlyEMI);

    // First-year annual interest payable on loan amount
    const annualInterest = Math.round(loanAmount * (parsedRate / 100));

    return {
      monthlyEMI,
      loanAmount,
      monthlySavings,
      annualInterest,
    };
  }, [propertyPriceInput, interestRate, loanTenure]);

  const handleCalculateSubmit = (e) => {
    e.preventDefault();
    setTenureOpen(false);
    setIsUpdating(true);
    setTimeout(() => setIsUpdating(false), 320);
  };

  const handlePriceChange = (e) => {
    const val = e.target.value;
    if (val === "" || /^\d*\.?\d{0,2}$/.test(val)) {
      setPropertyPriceInput(val);
    }
  };

  const handleRateChange = (e) => {
    const val = e.target.value;
    if (val === "" || /^\d*\.?\d{0,2}$/.test(val)) {
      setInterestRate(val);
    }
  };

  const displayCity = city.trim() || "your city";

  return (
    <section
      className="Calculator-section"
      aria-labelledby="Calculator-heading"
    >
      <div className="Calculator-container">
        {/* Left Info Column */}
        <div className="Calculator-hero">
          <div className="Calculator-badge">
            <span className="Calculator-badge__icon" aria-hidden="true">
              <CalculatorIcon size={14} strokeWidth={2.2} />
            </span>
            <span className="Calculator-badge__text">EMI Calculator</span>
          </div>

          <h2 id="Calculator-heading" className="Calculator-title">
            Calculate Your
            <span className="Calculator-title__accent"> Home Loan EMI</span>
          </h2>

          <p className="Calculator-subtitle">
            Enter your property budget, interest rate, and tenure for an instant
            EMI estimate with Utkal Property.
          </p>

          <div className="Calculator-features">
            <div className="Calculator-feature">
              <div className="Calculator-feature__icon" aria-hidden="true">
                <ClipboardCheck size={20} strokeWidth={1.9} />
              </div>
              <span className="Calculator-feature__label">
                Quick
                <br />
                Estimate
              </span>
            </div>

            <div className="Calculator-feature">
              <div className="Calculator-feature__icon" aria-hidden="true">
                <BadgeIndianRupee size={20} strokeWidth={1.9} />
              </div>
              <span className="Calculator-feature__label">
                Lower Interest
                <br />
                Rates
              </span>
            </div>

            <div className="Calculator-feature">
              <div className="Calculator-feature__icon" aria-hidden="true">
                <CreditCard size={20} strokeWidth={1.9} />
              </div>
              <span className="Calculator-feature__label">
                Easy EMI
                <br />
                Options
              </span>
            </div>
          </div>
        </div>

        {/* Right Calculator Card */}
        <div className="Calculator-card">
          {/* Card Header */}
          <div className="Calculator-card__header">
            <div className="Calculator-card__logo" aria-hidden="true">
              <CalculatorIcon size={21} strokeWidth={2} />
              <span className="Calculator-card__logo-home">
                <Home size={11} strokeWidth={2.4} />
              </span>
            </div>
            <div className="Calculator-card__header-text">
              <h3 className="Calculator-card__title">
                Home Loan EMI Calculator
              </h3>
              <p className="Calculator-card__desc">
                Customize your property price, rate, tenure, and location.
              </p>
            </div>
          </div>

          {/* Card Body */}
          <div className="Calculator-card__body">
            {/* Form Column */}
            <form
              className="Calculator-form"
              onSubmit={handleCalculateSubmit}
              noValidate
            >
              {/* Manual Property Price Input */}
              <div className="Calculator-field">
                <label
                  htmlFor="Calculator-price"
                  className="Calculator-field__label"
                >
                  <Home size={14} className="Calculator-field__label-icon" />
                  <span>Property Price (₹)</span>
                </label>
                <div className="Calculator-control">
                  <BadgeIndianRupee
                    size={16}
                    className="Calculator-control__prefix"
                  />
                  <input
                    id="Calculator-price"
                    type="text"
                    inputMode="numeric"
                    className="Calculator-input"
                    value={propertyPriceInput}
                    onChange={handlePriceChange}
                    placeholder="e.g. 5000000"
                    aria-label="Property Price in Rupees"
                  />
                </div>
              </div>

              {/* Interest Rate */}
              <div className="Calculator-field">
                <label
                  htmlFor="Calculator-rate"
                  className="Calculator-field__label"
                >
                  <Percent size={14} className="Calculator-field__label-icon" />
                  <span>Interest Rate (%)</span>
                </label>
                <div className="Calculator-control">
                  <Percent size={15} className="Calculator-control__prefix" />
                  <input
                    id="Calculator-rate"
                    type="text"
                    inputMode="decimal"
                    className="Calculator-input"
                    value={interestRate}
                    onChange={handleRateChange}
                    placeholder="8.5"
                    aria-label="Interest Rate Percentage"
                  />
                </div>
              </div>

              {/* Premium Custom Loan Tenure Dropdown */}
              <div className="Calculator-field" ref={dropdownRef}>
                <span className="Calculator-field__label">
                  <Calendar size={14} className="Calculator-field__label-icon" />
                  <span>Loan Tenure (Years)</span>
                </span>

                <div className="Calculator-dd">
                  <button
                    type="button"
                    className={`Calculator-dd__trigger ${
                      tenureOpen ? "is-open" : ""
                    }`}
                    aria-haspopup="listbox"
                    aria-expanded={tenureOpen}
                    aria-label={`Loan Tenure: ${selectedTenure.label}`}
                    onClick={() => setTenureOpen((prev) => !prev)}
                  >
                    <Calendar
                      size={16}
                      className="Calculator-control__prefix"
                    />
                    <span className="Calculator-dd__value">
                      {selectedTenure.label}
                    </span>
                    <span className="Calculator-dd__pill">
                      {selectedTenure.sub}
                    </span>
                    <ChevronDown
                      size={16}
                      className={`Calculator-dd__chevron ${
                        tenureOpen ? "is-rotated" : ""
                      }`}
                    />
                  </button>

                  {tenureOpen && (
                    <ul
                      className="Calculator-dd__menu"
                      role="listbox"
                      aria-label="Select loan tenure"
                    >
                      {LOAN_TENURES.map((item) => {
                        const isSelected = item.value === loanTenure;
                        return (
                          <li key={item.value} role="none">
                            <button
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              className={`Calculator-dd__option ${
                                isSelected ? "is-selected" : ""
                              }`}
                              onClick={() => {
                                setLoanTenure(item.value);
                                setTenureOpen(false);
                              }}
                            >
                              <span className="Calculator-dd__option-main">
                                <span className="Calculator-dd__option-title">
                                  {item.label}
                                </span>
                                <span className="Calculator-dd__option-sub">
                                  {item.sub}
                                </span>
                              </span>
                              <span className="Calculator-dd__check" aria-hidden="true">
                                {isSelected && <Check size={14} strokeWidth={2.6} />}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>

              {/* Manual Location Input */}
              <div className="Calculator-field">
                <label
                  htmlFor="Calculator-city"
                  className="Calculator-field__label"
                >
                  <MapPin size={14} className="Calculator-field__label-icon" />
                  <span>Your Location (City)</span>
                </label>
                <div className="Calculator-control">
                  <MapPin size={16} className="Calculator-control__prefix" />
                  <input
                    id="Calculator-city"
                    type="text"
                    className="Calculator-input"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Enter city or area"
                    aria-label="Your Location City"
                  />
                </div>
              </div>

              <button type="submit" className="Calculator-submit">
                <CalculatorIcon size={17} strokeWidth={2.2} />
                <span>Calculate EMI</span>
              </button>
            </form>

            {/* Results Column */}
            <div
              className={`Calculator-results ${
                isUpdating ? "Calculator-results--pulse" : ""
              }`}
              aria-live="polite"
            >
              <h4 className="Calculator-results__heading">Your EMI Estimate</h4>

              <div className="Calculator-results__list">
                {/* Estimated Monthly EMI */}
                <div className="Calculator-metric Calculator-metric--primary">
                  <div className="Calculator-metric__icon" aria-hidden="true">
                    <CalculatorIcon size={16} strokeWidth={2} />
                  </div>
                  <div className="Calculator-metric__content">
                    <span className="Calculator-metric__label">Monthly EMI</span>
                    <strong className="Calculator-metric__value Calculator-metric__value--highlight">
                      ₹{formatINR(estimate.monthlyEMI)}
                    </strong>
                  </div>
                </div>

                {/* Estimated Loan Amount */}
                <div className="Calculator-metric">
                  <div className="Calculator-metric__icon" aria-hidden="true">
                    <Wallet size={16} strokeWidth={2} />
                  </div>
                  <div className="Calculator-metric__content">
                    <span className="Calculator-metric__label">
                      Loan Amount (80%)
                    </span>
                    <strong className="Calculator-metric__value">
                      ₹{formatINR(estimate.loanAmount)}
                    </strong>
                  </div>
                </div>

                {/* Monthly Savings */}
                <div className="Calculator-metric">
                  <div className="Calculator-metric__icon" aria-hidden="true">
                    <TrendingUp size={16} strokeWidth={2} />
                  </div>
                  <div className="Calculator-metric__content">
                    <span className="Calculator-metric__label">
                      Monthly Savings
                    </span>
                    <strong className="Calculator-metric__value">
                      ₹{formatINR(estimate.monthlySavings)}
                    </strong>
                  </div>
                </div>

                {/* Annual Interest Payable */}
                <div className="Calculator-metric">
                  <div className="Calculator-metric__icon" aria-hidden="true">
                    <Leaf size={16} strokeWidth={2} />
                  </div>
                  <div className="Calculator-metric__content">
                    <span className="Calculator-metric__label">
                      1st-Yr Interest{" "}
                      <span className="Calculator-metric__dot" aria-hidden="true">
                        •
                      </span>
                    </span>
                    <strong className="Calculator-metric__value">
                      ₹{formatINR(estimate.annualInterest)}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="Calculator-note">
                <Clock size={15} className="Calculator-note__icon" />
                <span className="Calculator-note__text">
                  Tailored financing guidance available in {displayCity}.
                </span>
              </div>
            </div>
          </div>

          {/* Card Footer */}
          <div className="Calculator-card__footer">
            <p className="Calculator-disclaimer">
              Estimates are indicative based on 80% LTV financing.{" "}
              <button
                type="button"
                className="Calculator-cta-link"
                onClick={onBookConsultation}
              >
                <span>Book a free consultation</span>
                <ArrowRight size={13} strokeWidth={2.4} />
              </button>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Calculator;
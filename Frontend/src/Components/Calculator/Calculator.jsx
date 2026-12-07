import React, { useState, useMemo } from "react";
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
} from "lucide-react";
import "./Calculator.css";

const PROPERTY_PRICES = [
  2000000, 3000000, 4000000, 5000000, 6000000, 7500000, 10000000, 15000000,
  20000000,
];

const LOAN_TENURES = [5, 10, 15, 20, 25, 30];

const CITIES = [
  "Bhubaneswar, Odisha",
  "Cuttack, Odisha",
  "Puri, Odisha",
  "Rourkela, Odisha",
  "Sambalpur, Odisha",
  "Berhampur, Odisha",
  "Balasore, Odisha",
];

const formatINR = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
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
  const [propertyPrice, setPropertyPrice] = useState(5000000);
  const [interestRate, setInterestRate] = useState("8.5");
  const [loanTenure, setLoanTenure] = useState(20);
  const [city, setCity] = useState("Bhubaneswar, Odisha");
  const [isUpdating, setIsUpdating] = useState(false);

  const estimate = useMemo(() => {
    const parsedRate = Math.min(Math.max(parseFloat(interestRate) || 0, 1), 25);
    // Standard 80% LTV home loan financing (20% down payment)
    const loanAmount = Math.round(propertyPrice * 0.8);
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
  }, [propertyPrice, interestRate, loanTenure]);

  const handleCalculateSubmit = (e) => {
    e.preventDefault();
    setIsUpdating(true);
    setTimeout(() => setIsUpdating(false), 350);
  };

  const handleRateChange = (e) => {
    const val = e.target.value;
    if (val === "" || /^\d*\.?\d{0,2}$/.test(val)) {
      setInterestRate(val);
    }
  };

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
              <CalculatorIcon size={15} strokeWidth={2.2} />
            </span>
            <span className="Calculator-badge__text">EMI Calculator</span>
          </div>

          <h2 id="Calculator-heading" className="Calculator-title">
            Calculate Your
            <span className="Calculator-title__accent"> Home Loan EMI</span>
          </h2>

          <p className="Calculator-subtitle">
            Find out your monthly EMI, total interest, and how much you can
            borrow with Utkal Property.
          </p>

          <div className="Calculator-features">
            <div className="Calculator-feature">
              <div className="Calculator-feature__icon" aria-hidden="true">
                <ClipboardCheck size={22} strokeWidth={1.9} />
              </div>
              <span className="Calculator-feature__label">
                Quick
                <br />
                Estimate
              </span>
            </div>

            <div className="Calculator-feature">
              <div className="Calculator-feature__icon" aria-hidden="true">
                <BadgeIndianRupee size={22} strokeWidth={1.9} />
              </div>
              <span className="Calculator-feature__label">
                Lower Interest
                <br />
                Rates
              </span>
            </div>

            <div className="Calculator-feature">
              <div className="Calculator-feature__icon" aria-hidden="true">
                <CreditCard size={22} strokeWidth={1.9} />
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
              <CalculatorIcon size={24} strokeWidth={2} />
              <span className="Calculator-card__logo-home">
                <Home size={13} strokeWidth={2.4} />
              </span>
            </div>
            <div className="Calculator-card__header-text">
              <h3 className="Calculator-card__title">
                Home Loan EMI Calculator
              </h3>
              <p className="Calculator-card__desc">
                Get an instant estimate for your home loan.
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
              {/* Property Price */}
              <div className="Calculator-field">
                <label
                  htmlFor="Calculator-price"
                  className="Calculator-field__label"
                >
                  <Home size={15} className="Calculator-field__label-icon" />
                  <span>Property Price (₹)</span>
                </label>
                <div className="Calculator-control">
                  <Home size={17} className="Calculator-control__prefix" />
                  <select
                    id="Calculator-price"
                    className="Calculator-select"
                    value={propertyPrice}
                    onChange={(e) => setPropertyPrice(Number(e.target.value))}
                  >
                    {PROPERTY_PRICES.map((price) => (
                      <option key={price} value={price}>
                        {formatINR(price)}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={17} className="Calculator-control__suffix" />
                </div>
              </div>

              {/* Interest Rate */}
              <div className="Calculator-field">
                <label
                  htmlFor="Calculator-rate"
                  className="Calculator-field__label"
                >
                  <Percent size={15} className="Calculator-field__label-icon" />
                  <span>Interest Rate (%)</span>
                </label>
                <div className="Calculator-control">
                  <Percent size={16} className="Calculator-control__prefix" />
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

              {/* Loan Tenure */}
              <div className="Calculator-field">
                <label
                  htmlFor="Calculator-tenure"
                  className="Calculator-field__label"
                >
                  <Calendar size={15} className="Calculator-field__label-icon" />
                  <span>Loan Tenure (Years)</span>
                </label>
                <div className="Calculator-control">
                  <Calendar size={17} className="Calculator-control__prefix" />
                  <select
                    id="Calculator-tenure"
                    className="Calculator-select"
                    value={loanTenure}
                    onChange={(e) => setLoanTenure(Number(e.target.value))}
                  >
                    {LOAN_TENURES.map((yr) => (
                      <option key={yr} value={yr}>
                        {yr} Years
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={17} className="Calculator-control__suffix" />
                </div>
              </div>

              {/* Location */}
              <div className="Calculator-field">
                <label
                  htmlFor="Calculator-city"
                  className="Calculator-field__label"
                >
                  <MapPin size={15} className="Calculator-field__label-icon" />
                  <span>Your Location (City)</span>
                </label>
                <div className="Calculator-control">
                  <MapPin size={17} className="Calculator-control__prefix" />
                  <select
                    id="Calculator-city"
                    className="Calculator-select"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  >
                    {CITIES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={17} className="Calculator-control__suffix" />
                </div>
              </div>

              <button type="submit" className="Calculator-submit">
                <CalculatorIcon size={18} strokeWidth={2.2} />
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
                    <CalculatorIcon size={18} strokeWidth={2} />
                  </div>
                  <div className="Calculator-metric__content">
                    <span className="Calculator-metric__label">
                      Estimated Monthly EMI
                    </span>
                    <strong className="Calculator-metric__value Calculator-metric__value--highlight">
                      ₹{formatINR(estimate.monthlyEMI)}
                    </strong>
                  </div>
                </div>

                {/* Estimated Loan Amount */}
                <div className="Calculator-metric">
                  <div className="Calculator-metric__icon" aria-hidden="true">
                    <Wallet size={18} strokeWidth={2} />
                  </div>
                  <div className="Calculator-metric__content">
                    <span className="Calculator-metric__label">
                      Estimated Loan Amount (80%)
                    </span>
                    <strong className="Calculator-metric__value">
                      ₹{formatINR(estimate.loanAmount)}
                    </strong>
                  </div>
                </div>

                {/* Monthly Savings */}
                <div className="Calculator-metric">
                  <div className="Calculator-metric__icon" aria-hidden="true">
                    <TrendingUp size={18} strokeWidth={2} />
                  </div>
                  <div className="Calculator-metric__content">
                    <span className="Calculator-metric__label">
                      Monthly Savings (Approx.)
                    </span>
                    <strong className="Calculator-metric__value">
                      ₹{formatINR(estimate.monthlySavings)}
                    </strong>
                  </div>
                </div>

                {/* Annual Interest Payable */}
                <div className="Calculator-metric">
                  <div className="Calculator-metric__icon" aria-hidden="true">
                    <Leaf size={18} strokeWidth={2} />
                  </div>
                  <div className="Calculator-metric__content">
                    <span className="Calculator-metric__label">
                      Annual Interest Payable{" "}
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
                <Clock size={16} className="Calculator-note__icon" />
                <span className="Calculator-note__text">
                  Affordable home loan options available in{" "}
                  {city.split(",")[0]}.
                </span>
              </div>
            </div>
          </div>

          {/* Card Footer */}
          <div className="Calculator-card__footer">
            <p className="Calculator-disclaimer">
              Estimates by Utkal Property are approximate. Final pricing and
              subsidy eligibility are confirmed after a free site survey.{" "}
              <button
                type="button"
                className="Calculator-cta-link"
                onClick={onBookConsultation}
              >
                <span>Book a free consultation</span>
                <ArrowRight size={14} strokeWidth={2.4} />
              </button>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Calculator;
import React, { useState } from 'react';
import { Sparkles, ArrowRight, ArrowLeft, ShieldCheck, DollarSign, User, Target, PieChart } from 'lucide-react';
import { transactionApi } from '../../api/transactionApi';
import { budgetApi } from '../../api/budgetApi';
import { profileApi } from '../../api/profileApi';
import RupeeCoinLoader from '../common/RupeeCoinLoader';
import './OnboardingModal.css';

const ALL_BUDGET_CATEGORIES = [
  { id: 'Food', name: 'Food & Dining', icon: 'restaurant', defaultPlaceholder: '8000', hint: 'Restaurants, delivery, cafes' },
  { id: 'Travel & Transport', name: 'Travel & Transport', icon: 'commute', defaultPlaceholder: '4000', hint: 'Fuel, cabs, transit, flights' },
  { id: 'Online Shopping', name: 'Online Shopping', icon: 'shopping_bag', defaultPlaceholder: '5000', hint: 'Apparel, gadgets, purchases' },
  { id: 'Utilities', name: 'Bills & Utilities', icon: 'receipt_long', defaultPlaceholder: '3500', hint: 'Electricity, wifi, gas, mobile' },
  { id: 'Groceries', name: 'Groceries & Supplies', icon: 'local_grocery_store', defaultPlaceholder: '6000', hint: 'Supermarkets, dairy, staples' },
  { id: 'Entertainment', name: 'Entertainment & Leisure', icon: 'movie', defaultPlaceholder: '3000', hint: 'Movies, streaming, outings' },
  { id: 'Health', name: 'Health & Medical', icon: 'medical_services', defaultPlaceholder: '2500', hint: 'Medicines, consultation, gym' },
  { id: 'Rent', name: 'Housing & Rent', icon: 'home', defaultPlaceholder: '15000', hint: 'Rent, maintenance, society dues' },
  { id: 'Education', name: 'Education & Learning', icon: 'school', defaultPlaceholder: '2000', hint: 'Courses, books, tuition' },
  { id: 'Other', name: 'Other Miscellaneous', icon: 'category', defaultPlaceholder: '2000', hint: 'Gifts, personal, general' }
];

export default function OnboardingModal({ user, onComplete }) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Step 1: Cashflow (Finance Questions)
  const [income, setIncome] = useState('');
  const [fixedExpenses, setFixedExpenses] = useState('');
  const [emis, setEmis] = useState('0');

  // Step 2: Profile (Personal Demographics)
  const [fullName, setFullName] = useState(user?.name || '');
  const [age, setAge] = useState('');
  const [occupation, setOccupation] = useState('');
  const [dependents, setDependents] = useState('0');

  // Step 3: Goals & Risk (Investment Persona)
  const [primaryGoal, setPrimaryGoal] = useState('Buy a Home & Wealth Building');
  const [targetGoalAmount, setTargetGoalAmount] = useState('1500000');
  const [targetRetirementAge, setTargetRetirementAge] = useState('55');
  const [riskTolerance, setRiskTolerance] = useState('Moderate');

  // Step 4: Multi-Category Budgets (Initial: Food prefilled, user can add any category via dropdown or chips)
  const [budgets, setBudgets] = useState([
    { category: 'Food', limitAmount: '8000' }
  ]);

  const handleBudgetCategoryChange = (index, newCat) => {
    setBudgets(prev => {
      const copy = [...prev];
      copy[index] = { ...copy[index], category: newCat };
      return copy;
    });
  };

  const handleBudgetAmountChange = (index, newAmount) => {
    setBudgets(prev => {
      const copy = [...prev];
      copy[index] = { ...copy[index], limitAmount: newAmount };
      return copy;
    });
  };

  const handleAddBudgetRow = (suggestedCat = null) => {
    const used = budgets.map(b => b.category);
    let nextCat = suggestedCat;
    if (!nextCat) {
      const nextAvail = ALL_BUDGET_CATEGORIES.find(c => !used.includes(c.id));
      nextCat = nextAvail ? nextAvail.id : 'Other';
    }
    const meta = ALL_BUDGET_CATEGORIES.find(c => c.id === nextCat);
    setBudgets(prev => [
      ...prev,
      { category: nextCat, limitAmount: meta ? meta.defaultPlaceholder : '3000' }
    ]);
  };

  const handleRemoveBudgetRow = (index) => {
    if (budgets.length <= 1) return;
    setBudgets(prev => prev.filter((_, idx) => idx !== index));
  };

  const validBudgets = budgets.filter(b => b.category && b.limitAmount && parseFloat(b.limitAmount) > 0);
  const filledCount = validBudgets.length;
  const totalAllocated = validBudgets.reduce((sum, b) => sum + (parseFloat(b.limitAmount) || 0), 0);

  const handleNext = () => {
    if (step === 1) {
      if (!income || parseFloat(income) <= 0) {
        alert('Please enter your estimated monthly income.');
        return;
      }
      if (!fixedExpenses || parseFloat(fixedExpenses) < 0) {
        alert('Please enter your estimated monthly fixed living expenses.');
        return;
      }
    }

    if (step === 2) {
      if (!fullName.trim()) {
        alert('Please enter your name.');
        return;
      }
      const numAge = parseInt(age);
      if (!age || isNaN(numAge) || numAge < 18 || numAge > 100) {
        alert('Please enter a valid age between 18 and 100.');
        return;
      }
      if (!occupation.trim()) {
        alert('Please enter your occupation / profession.');
        return;
      }
    }

    if (step === 3) {
      if (!primaryGoal.trim()) {
        alert('Please specify your primary financial goal.');
        return;
      }
      if (!targetGoalAmount || parseFloat(targetGoalAmount) <= 0) {
        alert('Please enter a target goal amount.');
        return;
      }
      const retAge = parseInt(targetRetirementAge);
      if (!retAge || retAge < 35 || retAge > 80) {
        alert('Please enter a realistic target retirement age (35-80).');
        return;
      }
    }

    setStep(prev => prev + 1);
  };

  const handleBack = () => {
    setStep(prev => Math.max(1, prev - 1));
  };

  const handleFinish = async (e) => {
    e.preventDefault();
    if (validBudgets.length === 0) {
      alert('Please enter a monthly budget for at least 1 category (e.g. Food & Dining) to continue.');
      return;
    }

    setLoading(true);
    const today = new Date().toISOString().split('T')[0];

    try {
      // 1. Save User Profile with real data immediately (0ms)
      const cleanProfile = {
        fullName: fullName.trim() || user?.name || 'FinMitra User',
        age: parseInt(age) || 25,
        occupation: occupation.trim() || 'Professional',
        city: 'India',
        monthlyIncome: parseFloat(income) || 0,
        monthlyFixedExpenses: parseFloat(fixedExpenses) || 0,
        monthlyEMIs: parseFloat(emis) || 0,
        dependents: parseInt(dependents) || 0,
        riskTolerance,
        investmentHorizon: '5-10 Years',
        primaryGoal: primaryGoal.trim() || 'Wealth Building',
        targetGoalAmount: parseFloat(targetGoalAmount) || 1000000,
        targetRetirementAge: parseInt(targetRetirementAge) || 60,
        emergencyFundMonths: 3,
        isProfileCompleted: true
      };
      profileApi.saveUserProfile(cleanProfile, user?.email);

      // 2. Prepare concurrent operations for immediate local save & parallel backend sync
      const syncPromises = [];

      // Initial Salary Income Transaction
      if (parseFloat(income) > 0) {
        syncPromises.push(
          transactionApi.createTransaction({
            amount: parseFloat(income),
            category: 'Salary',
            note: 'Monthly salary / income baseline',
            type: 'INCOME',
            date: today
          })
        );
      }

      // Initial Fixed Expense Transaction
      if (parseFloat(fixedExpenses) > 0) {
        syncPromises.push(
          transactionApi.createTransaction({
            amount: parseFloat(fixedExpenses),
            category: 'Rent',
            note: 'Monthly fixed living expenses',
            type: 'EXPENSE',
            date: today
          })
        );
      }

      // Category Budget Limits (for every category filled by the user)
      for (const b of validBudgets) {
        syncPromises.push(
          budgetApi.setBudget({
            category: b.category,
            limitAmount: parseFloat(b.limitAmount)
          })
        );
      }

      // 3. Mark user as onboarded in localStorage
      localStorage.setItem(`finmitra_onboarded_${user?.email || 'user'}`, 'true');

      // Await all parallel operations with a fast 1500ms safety timeout so user is never stalled
      await Promise.race([
        Promise.allSettled(syncPromises),
        new Promise(r => setTimeout(r, 1500))
      ]);

      // Broadcast update event so all views refresh in 0ms
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('finmitra_data_updated'));
      }

      // Quick smooth handoff transition (250ms)
      await new Promise(r => setTimeout(r, 250));

      if (onComplete) {
        onComplete();
      }
    } catch (err) {
      console.error('Onboarding Profile Setup Error:', err);
      localStorage.setItem(`finmitra_onboarded_${user?.email || 'user'}`, 'true');
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('finmitra_data_updated'));
      }
      if (onComplete) onComplete();
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="onboarding-backdrop" style={{ background: 'rgba(0, 0, 0, 0.4)', backdropFilter: 'blur(8px)' }}>
        <RupeeCoinLoader />
      </div>
    );
  }

  return (
    <div className="onboarding-backdrop">
      <div className="onboarding-card">
        {/* Header Badge */}
        <div className="onboarding-header">
          <div className="flex items-center justify-center mb-1">
            <img src="/logo.png" alt="FinMitra Logo" className="w-11 h-11 rounded-xl shadow-md object-contain" />
          </div>
          <div className="onboarding-badge">
            <Sparkles size={14} />
            <span>FinMitra Financial & Profile Setup</span>
          </div>
          <h2 className="onboarding-title text-xl">Let's build your financial profile</h2>
          <p className="onboarding-sub text-xs">Answer a few questions to calibrate your AI advisor and dashboard metrics.</p>
        </div>

        {/* Step Indicator Pills */}
        <div className="steps-indicator">
          <div className={`step-pill ${step >= 1 ? 'active' : ''}`}>1. Cashflow</div>
          <div className={`step-pill ${step >= 2 ? 'active' : ''}`}>2. Profile</div>
          <div className={`step-pill ${step >= 3 ? 'active' : ''}`}>3. Goals & Risk</div>
          <div className={`step-pill ${step >= 4 ? 'active' : ''}`}>4. Budget</div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleFinish} className="onboarding-form">
          {/* STEP 1: Finance Questions (Cashflow) */}
          {step === 1 && (
            <div className="step-content">
              <div className="step-icon-badge">
                <DollarSign size={24} />
              </div>
              <h3>1. Your Monthly Cashflow</h3>
              <p className="step-desc">Enter your recurring monthly earnings and fixed obligations.</p>

              <div className="input-group">
                <label>Monthly Take-Home Income (₹) *</label>
                <input
                  type="number"
                  placeholder="e.g. 65000"
                  value={income}
                  onChange={(e) => setIncome(e.target.value)}
                  required
                  autoFocus
                />
                <span className="step-hint">Salary or primary monthly incoming revenue.</span>
              </div>

              <div className="input-row">
                <div className="input-group">
                  <label>Fixed Living Expenses (₹) *</label>
                  <input
                    type="number"
                    placeholder="e.g. 25000"
                    value={fixedExpenses}
                    onChange={(e) => setFixedExpenses(e.target.value)}
                    required
                  />
                  <span className="step-hint">Rent, utilities, groceries</span>
                </div>

                <div className="input-group">
                  <label>Existing Monthly EMIs (₹)</label>
                  <input
                    type="number"
                    placeholder="0 if none"
                    value={emis}
                    onChange={(e) => setEmis(e.target.value)}
                  />
                  <span className="step-hint">Home/car/personal loan</span>
                </div>
              </div>

              <button type="button" className="btn btn-primary full-btn" onClick={handleNext}>
                Continue to Profile Questions <ArrowRight size={16} />
              </button>
            </div>
          )}

          {/* STEP 2: Profile Questions (Demographics) */}
          {step === 2 && (
            <div className="step-content">
              <div className="step-icon-badge">
                <User size={24} />
              </div>
              <h3>2. Profile & Life Stage</h3>
              <p className="step-desc">Used directly to compute your 100 - age asset allocation and risk profile.</p>

              <div className="input-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  placeholder="Your Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  autoFocus
                />
              </div>

              <div className="input-row">
                <div className="input-group">
                  <label>Age (Years) *</label>
                  <input
                    type="number"
                    min="18"
                    max="100"
                    placeholder="e.g. 24"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    required
                  />
                  <span className="step-hint">Determines equity-debt ratio</span>
                </div>

                <div className="input-group">
                  <label>Dependents</label>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    value={dependents}
                    onChange={(e) => setDependents(e.target.value)}
                  />
                  <span className="step-hint">Children / elderly dependents</span>
                </div>
              </div>

              <div className="input-group">
                <label>Occupation / Profession *</label>
                <input
                  type="text"
                  placeholder="e.g. Software Engineer, Business Owner, Student, Doctor"
                  value={occupation}
                  onChange={(e) => setOccupation(e.target.value)}
                  required
                />
              </div>

              <div className="btn-row">
                <button type="button" className="btn-secondary" onClick={handleBack}>
                  <ArrowLeft size={16} /> Back
                </button>
                <button type="button" className="btn btn-primary" style={{ margin: 0, flex: 1 }} onClick={handleNext}>
                  Continue to Goals <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Goals & Risk Strategy */}
          {step === 3 && (
            <div className="step-content">
              <div className="step-icon-badge">
                <Target size={24} />
              </div>
              <h3>3. Financial Goals & Risk Appetite</h3>
              <p className="step-desc">Tell FinMitra AI what you are building towards.</p>

              <div className="input-group">
                <label>Primary Financial Goal *</label>
                <input
                  type="text"
                  placeholder="e.g. Buy a Home & Wealth Building, Kid's Education"
                  value={primaryGoal}
                  onChange={(e) => setPrimaryGoal(e.target.value)}
                  required
                  autoFocus
                />
              </div>

              <div className="input-row">
                <div className="input-group">
                  <label>Target Goal Amount (₹) *</label>
                  <input
                    type="number"
                    step="50000"
                    placeholder="e.g. 1500000"
                    value={targetGoalAmount}
                    onChange={(e) => setTargetGoalAmount(e.target.value)}
                    required
                  />
                </div>

                <div className="input-group">
                  <label>Target Retirement Age *</label>
                  <input
                    type="number"
                    min="35"
                    max="80"
                    placeholder="e.g. 55"
                    value={targetRetirementAge}
                    onChange={(e) => setTargetRetirementAge(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="input-group">
                <label>Risk Tolerance / Investment Style</label>
                <div className="risk-selector">
                  {['Conservative', 'Moderate', 'Aggressive'].map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setRiskTolerance(level)}
                      className={`risk-option ${riskTolerance === level ? 'selected' : ''}`}
                    >
                      <span>{level}</span>
                      <span style={{ fontSize: '0.7rem', opacity: 0.8 }}>
                        {level === 'Conservative' ? 'Safety' : level === 'Moderate' ? 'Balanced' : 'High Growth'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="btn-row">
                <button type="button" className="btn-secondary" onClick={handleBack}>
                  <ArrowLeft size={16} /> Back
                </button>
                <button type="button" className="btn btn-primary" style={{ margin: 0, flex: 1 }} onClick={handleNext}>
                  Continue to Budget <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Category Budgets & Dashboard Entry */}
          {step === 4 && (
            <div className="step-content">
              <div className="step-icon-badge">
                <PieChart size={24} />
              </div>
              <h3>4. Set Your Category Budgets</h3>
              <p className="step-desc">
                Allocate monthly spending limits for each category. At least 1 category is required.
              </p>

              {/* Informative Guidance & Recommendation Box */}
              <div className="budget-advice-box">
                <div className="flex items-start gap-2.5">
                  <div className="p-1 rounded-md bg-secondary/15 text-secondary flex-shrink-0 mt-0.5">
                    <Sparkles size={16} />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-xs font-bold text-on-surface">
                        At least 1 category required
                      </span>
                      <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                        filledCount === 1 
                          ? 'bg-amber-500/15 text-amber-500 dark:text-amber-400 border border-amber-500/30' 
                          : filledCount < 4
                            ? 'bg-blue-500/15 text-blue-500 dark:text-blue-400 border border-blue-500/30'
                            : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                      }`}>
                        {filledCount === 1 
                          ? '⚠️ 1 set — Add more categories below' 
                          : `${filledCount} categories active`}
                      </span>
                    </div>
                    <p className="text-[12px] text-on-surface-variant mt-1 leading-snug">
                      Food & Dining is prefilled. We strongly encourage adding limits for <strong>Travel, Shopping, Utilities, and Groceries</strong> so FinMitra AI can monitor leakages across all your spending.
                    </p>
                  </div>
                </div>
              </div>

              {/* Dynamic Budget Rows */}
              <div className="budget-builder-list">
                {budgets.map((b, index) => {
                  const usedByOthers = budgets
                    .filter((_, idx) => idx !== index)
                    .map(item => item.category);

                  const currentMeta = ALL_BUDGET_CATEGORIES.find(c => c.id === b.category);

                  return (
                    <div key={index} className="budget-row-card">
                      {/* Category Dropdown */}
                      <div className="input-group" style={{ margin: 0, flex: 1.4 }}>
                        <label>Category {index + 1}</label>
                        <select 
                          value={b.category} 
                          onChange={(e) => handleBudgetCategoryChange(index, e.target.value)}
                        >
                          {ALL_BUDGET_CATEGORIES.map(cat => (
                            <option 
                              key={cat.id} 
                              value={cat.id}
                              disabled={usedByOthers.includes(cat.id)}
                            >
                              {cat.name} {usedByOthers.includes(cat.id) ? '(Added)' : ''}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Limit Amount Input */}
                      <div className="input-group" style={{ margin: 0, flex: 1 }}>
                        <label>Monthly Limit (₹) *</label>
                        <input
                          type="number"
                          placeholder={currentMeta ? `e.g. ${currentMeta.defaultPlaceholder}` : 'e.g. 5000'}
                          value={b.limitAmount}
                          onChange={(e) => handleBudgetAmountChange(index, e.target.value)}
                          required
                          min="1"
                          autoFocus={index === 0}
                        />
                      </div>

                      {/* Remove Button (if more than 1 budget row) */}
                      {budgets.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveBudgetRow(index)}
                          className="btn-remove-budget"
                          title="Remove this category"
                          aria-label="Remove category budget"
                        >
                          <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>delete</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Add Another Category Button and Quick-Pick Chips */}
              {budgets.length < ALL_BUDGET_CATEGORIES.length && (
                <div className="budget-add-section">
                  <button
                    type="button"
                    onClick={() => handleAddBudgetRow()}
                    className="btn-add-budget"
                  >
                    <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>add_circle</span>
                    <span>+ Add Another Category Budget</span>
                  </button>

                  {/* Quick-Pick Remaining Categories */}
                  <div className="quick-category-chips">
                    <span className="quick-chips-label">Quick add:</span>
                    <div className="quick-chips-row">
                      {ALL_BUDGET_CATEGORIES
                        .filter(cat => !budgets.some(b => b.category === cat.id))
                        .slice(0, 5)
                        .map(cat => (
                          <button
                            key={cat.id}
                            type="button"
                            className="chip-btn"
                            onClick={() => handleAddBudgetRow(cat.id)}
                            title={`Add ${cat.name}`}
                          >
                            <span className="material-symbols-outlined text-[13px]">{cat.icon}</span>
                            <span>+ {cat.name.split(' ')[0]}</span>
                          </button>
                        ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Budget Allocation Summary Box */}
              <div className="budget-summary-box">
                <div>
                  <span style={{ color: 'var(--on-surface-variant)', fontWeight: 500 }}>Total Monthly Budgets:</span>
                  <span style={{ marginLeft: '8px', fontWeight: 700, color: 'var(--on-surface)', fontSize: '0.95rem' }}>
                    ₹{totalAllocated.toLocaleString('en-IN')}
                  </span>
                </div>
                {parseFloat(income) > 0 && (
                  <span style={{ 
                    fontSize: '0.72rem', 
                    fontWeight: 700, 
                    padding: '2px 8px', 
                    borderRadius: '6px', 
                    background: 'var(--secondary-container)', 
                    color: 'var(--on-secondary-container)' 
                  }}>
                    {Math.round((totalAllocated / parseFloat(income)) * 100)}% of Income
                  </span>
                )}
              </div>

              <div className="btn-row">
                <button type="button" className="btn-secondary" onClick={handleBack} disabled={loading}>
                  <ArrowLeft size={16} /> Back
                </button>
                <button type="submit" className="btn btn-primary" style={{ margin: 0, flex: 1 }} disabled={loading}>
                  {loading ? 'Configuring AI & Dashboard...' : 'Complete Profile & Enter Dashboard ✨'}
                </button>
              </div>
            </div>
          )}
        </form>

        <div className="onboarding-footer">
          <ShieldCheck size={14} />
          <span>Your data is stored securely and private to your account.</span>
        </div>
      </div>
    </div>
  );
}

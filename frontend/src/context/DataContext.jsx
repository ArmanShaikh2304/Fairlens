import { createContext, useContext, useState } from 'react';

const DataContext = createContext();

// Demo datasets for Scenario Mode
const DEMO_DATASETS = {
  loan: {
    id: 'demo-loan',
    name: 'Loan Approval Dataset',
    description: 'Bank loan approval decisions with potential gender and age bias',
    rows: 1000,
    columns: ['age', 'gender', 'income', 'credit_score', 'loan_amount', 'employment_years', 'education', 'approved'],
    sensitiveAttributes: ['gender', 'age'],
    target: 'approved',
    preview: Array.from({ length: 20 }, (_, i) => ({
      age: 25 + Math.floor(Math.random() * 40),
      gender: Math.random() > 0.5 ? 'Male' : 'Female',
      income: 25000 + Math.floor(Math.random() * 75000),
      credit_score: 500 + Math.floor(Math.random() * 350),
      loan_amount: 5000 + Math.floor(Math.random() * 45000),
      employment_years: Math.floor(Math.random() * 20),
      education: ['High School', 'Bachelor', 'Master', 'PhD'][Math.floor(Math.random() * 4)],
      approved: Math.random() > 0.4 ? 1 : 0,
    })),
    stats: {
      totalSamples: 1000,
      positiveRate: 0.62,
      genderSplit: { Male: 580, Female: 420 },
      avgAge: 38.5,
      avgIncome: 52400,
    }
  },
  hiring: {
    id: 'demo-hiring',
    name: 'Hiring Decision Dataset',
    description: 'Tech company hiring decisions with potential racial and gender bias',
    rows: 800,
    columns: ['gender', 'race', 'education_level', 'experience_years', 'skills_score', 'interview_score', 'referral', 'hired'],
    sensitiveAttributes: ['gender', 'race'],
    target: 'hired',
    preview: Array.from({ length: 20 }, (_, i) => ({
      gender: Math.random() > 0.5 ? 'Male' : 'Female',
      race: ['White', 'Asian', 'Black', 'Hispanic'][Math.floor(Math.random() * 4)],
      education_level: ['Bachelor', 'Master', 'PhD'][Math.floor(Math.random() * 3)],
      experience_years: Math.floor(Math.random() * 15),
      skills_score: 40 + Math.floor(Math.random() * 60),
      interview_score: 50 + Math.floor(Math.random() * 50),
      referral: Math.random() > 0.7 ? 1 : 0,
      hired: Math.random() > 0.45 ? 1 : 0,
    })),
    stats: {
      totalSamples: 800,
      positiveRate: 0.55,
      genderSplit: { Male: 520, Female: 280 },
      avgExperience: 6.2,
      avgSkillsScore: 68.4,
    }
  },
  healthcare: {
    id: 'demo-healthcare',
    name: 'Healthcare Treatment Dataset',
    description: 'Patient treatment approval decisions with potential bias',
    rows: 1200,
    columns: ['age', 'gender', 'race', 'insurance_type', 'condition_severity', 'income_bracket', 'prior_visits', 'treatment_approved'],
    sensitiveAttributes: ['race', 'gender', 'insurance_type'],
    target: 'treatment_approved',
    preview: Array.from({ length: 20 }, (_, i) => ({
      age: 20 + Math.floor(Math.random() * 60),
      gender: Math.random() > 0.5 ? 'Male' : 'Female',
      race: ['White', 'Black', 'Hispanic', 'Asian'][Math.floor(Math.random() * 4)],
      insurance_type: ['Private', 'Medicare', 'Medicaid', 'Uninsured'][Math.floor(Math.random() * 4)],
      condition_severity: Math.floor(Math.random() * 10) + 1,
      income_bracket: ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)],
      prior_visits: Math.floor(Math.random() * 20),
      treatment_approved: Math.random() > 0.35 ? 1 : 0,
    })),
    stats: {
      totalSamples: 1200,
      positiveRate: 0.65,
      raceSplit: { White: 420, Black: 300, Hispanic: 280, Asian: 200 },
      avgAge: 48.3,
      avgSeverity: 5.5,
    }
  }
};

export function DataProvider({ children }) {
  const [currentDataset, setCurrentDataset] = useState(null);
  const [analysisResults, setAnalysisResults] = useState(null);
  const [uploadedDatasets, setUploadedDatasets] = useState([]);
  const [models, setModels] = useState([]);
  const [monitoringData, setMonitoringData] = useState([]);

  const loadDemoDataset = (key) => {
    const dataset = DEMO_DATASETS[key];
    if (dataset) {
      setCurrentDataset(dataset);
      // Generate demo analysis results
      setAnalysisResults(generateDemoAnalysis(key));
    }
  };

  const addUploadedDataset = (dataset) => {
    setUploadedDatasets(prev => [...prev, dataset]);
    setCurrentDataset(dataset);
  };

  const clearData = () => {
    setCurrentDataset(null);
    setAnalysisResults(null);
  };

  return (
    <DataContext.Provider value={{
      currentDataset,
      setCurrentDataset,
      analysisResults,
      setAnalysisResults,
      uploadedDatasets,
      addUploadedDataset,
      models,
      setModels,
      monitoringData,
      setMonitoringData,
      loadDemoDataset,
      clearData,
      demoDatasets: DEMO_DATASETS,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);

// Generate realistic demo analysis results
function generateDemoAnalysis(datasetKey) {
  const biasMetrics = {
    loan: {
      disparateImpact: { gender: 0.72, age: 0.81 },
      statisticalParity: { gender: -0.18, age: -0.09 },
      equalOpportunity: { gender: -0.15, age: -0.07 },
      overallRiskScore: 68,
      riskCategory: 'Medium',
    },
    hiring: {
      disparateImpact: { gender: 0.61, race: 0.55 },
      statisticalParity: { gender: -0.24, race: -0.31 },
      equalOpportunity: { gender: -0.19, race: -0.27 },
      overallRiskScore: 82,
      riskCategory: 'High',
    },
    healthcare: {
      disparateImpact: { race: 0.68, gender: 0.85, insurance_type: 0.59 },
      statisticalParity: { race: -0.21, gender: -0.08, insurance_type: -0.29 },
      equalOpportunity: { race: -0.18, gender: -0.06, insurance_type: -0.25 },
      overallRiskScore: 75,
      riskCategory: 'High',
    },
  };

  const featureImportance = {
    loan: [
      { feature: 'credit_score', importance: 0.32 },
      { feature: 'income', importance: 0.24 },
      { feature: 'loan_amount', importance: 0.15 },
      { feature: 'employment_years', importance: 0.12 },
      { feature: 'gender', importance: 0.09 },
      { feature: 'age', importance: 0.05 },
      { feature: 'education', importance: 0.03 },
    ],
    hiring: [
      { feature: 'skills_score', importance: 0.28 },
      { feature: 'interview_score', importance: 0.22 },
      { feature: 'experience_years', importance: 0.18 },
      { feature: 'gender', importance: 0.13 },
      { feature: 'race', importance: 0.10 },
      { feature: 'education_level', importance: 0.06 },
      { feature: 'referral', importance: 0.03 },
    ],
    healthcare: [
      { feature: 'condition_severity', importance: 0.30 },
      { feature: 'insurance_type', importance: 0.20 },
      { feature: 'prior_visits', importance: 0.15 },
      { feature: 'race', importance: 0.12 },
      { feature: 'age', importance: 0.10 },
      { feature: 'income_bracket', importance: 0.08 },
      { feature: 'gender', importance: 0.05 },
    ],
  };

  return {
    bias: biasMetrics[datasetKey] || biasMetrics.loan,
    featureImportance: featureImportance[datasetKey] || featureImportance.loan,
    timestamp: new Date().toISOString(),
    modelType: 'Random Forest',
    accuracy: 0.84 + Math.random() * 0.08,
  };
}

import { createContext, useContext, useState } from 'react';

const ELI10Context = createContext();

const simplifications = {
  'Disparate Impact': 'Fairness Check',
  'Statistical Parity': 'Equal Chances',
  'Equal Opportunity': 'Fair Results',
  'disparate impact': 'fairness check',
  'statistical parity': 'equal chances', 
  'equal opportunity': 'fair results',
  'Re-weighting': 'Balancing the scales',
  'Resampling': 'Making groups equal',
  'Feature Removal': 'Removing unfair info',
  'Random Forest': 'Smart Decision Maker',
  'Logistic Regression': 'Simple Predictor',
  'XGBoost': 'Advanced Predictor',
  'Neural Network': 'Brain-like AI',
  'F1 Score': 'Overall Quality',
  'Precision': 'Accuracy of Yes answers',
  'Recall': 'Finding all correct answers',
  'SHAP': 'Why the AI decided this',
  'LIME': 'Simple explanation of one decision',
  'TPR': 'How often it correctly says Yes',
};

const eli10Explanations = {
  disparateImpact: "This checks if the AI treats different groups fairly. Think of it like making sure everyone gets equal turns on the playground. A score close to 100% means fair!",
  statisticalParity: "This measures if different groups get chosen at the same rate. It's like checking if boys and girls both get picked equally for teams.",
  equalOpportunity: "This checks if the AI is equally good at finding talented people in every group. Like making sure a teacher notices good students regardless of where they sit.",
  riskScore: "This is like a report card for fairness. A low score means the AI is being fair. A high score means it needs to do better!",
  featureImportance: "This shows what the AI pays attention to most when making decisions. Like showing what a teacher looks at when giving grades.",
  mitigation: "This is like fixing a crooked picture frame — we're adjusting things so the AI treats everyone more fairly.",
  biasDetected: "The AI isn't being fair to everyone. Some groups are getting better treatment than others, and we need to fix that!",
};

export function ELI10Provider({ children }) {
  const [isELI10, setIsELI10] = useState(false);

  const toggleELI10 = () => setIsELI10(prev => !prev);

  const simplify = (text) => {
    if (!isELI10 || !text) return text;
    let result = text;
    Object.entries(simplifications).forEach(([key, val]) => {
      result = result.replaceAll(key, val);
    });
    return result;
  };

  const getExplanation = (key) => {
    return isELI10 ? (eli10Explanations[key] || '') : '';
  };

  return (
    <ELI10Context.Provider value={{ isELI10, toggleELI10, simplify, getExplanation }}>
      {children}
    </ELI10Context.Provider>
  );
}

export const useELI10 = () => useContext(ELI10Context);

/**
 * Official Government Forestry Formulas
 * 
 * To update the formula, change the logic here.
 * This is the central source of truth for all volume calculations.
 */

export const TREE_FORMULAS = {
  // Standard Volume Formula: V = (G/4)^2 * (Height/Age Factor)
  // Current: V = (Girth/4)^2 * (Age * 0.15)
  calculateVolume: (girth, age) => {
    const girthFactor = Math.pow(girth / 4, 2);
    const ageFactor = age * 0.15;
    
    const total = parseFloat((girthFactor * ageFactor).toFixed(3));
    const timber = parseFloat((total * 0.75).toFixed(3)); // 75% Timber
    const fuelwood = parseFloat((total - timber).toFixed(3)); // 25% Fuelwood
    
    return {
      timber,
      fuelwood,
      total
    };
  }
};

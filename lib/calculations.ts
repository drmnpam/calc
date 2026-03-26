export interface CalcInputs {
  price: number;
  variableCost: number;
  baseVolume: number;
  discountPercent: number;
  adBudget: number;
  expectedDiscountVolumeIncrease: number;
  expectedAdVolumeIncrease: number;
}

export interface CalcResults {
  cm: number;
  cmPercent: number;
  newPriceAfterDiscount: number;
  newCMAfterDiscount: number;
  newCMPercentAfterDiscount: number;
  gainFromNewSalesDiscount: number;
  lossOnBaseVolume: number;
  deltaCMDiscount: number;
  discountROI: number;
  breakevenVolumeIncreasePercent: number;
  adBreakevenUnits: number;
  adBreakevenPercent: number;
  deltaCMAd: number;
  adROI: number;
  roiDifference: number;
}

export function calculate(i: CalcInputs): CalcResults {
  const cm = i.price - i.variableCost;
  const cmPercent = i.price > 0 ? (cm / i.price) * 100 : 0;

  const newPrice = i.price * (1 - i.discountPercent / 100);
  const newCM = newPrice - i.variableCost;
  const newCMPercent = newPrice > 0 ? (newCM / newPrice) * 100 : 0;

  const addedUnitsDiscount = i.baseVolume * (i.expectedDiscountVolumeIncrease / 100);
  const gainFromNewSalesDiscount = addedUnitsDiscount * newCM;
  const lossOnBaseVolume = i.baseVolume * (cm - newCM);
  const deltaCMDiscount = gainFromNewSalesDiscount - lossOnBaseVolume;

  const investment = lossOnBaseVolume;
  const discountROI = investment > 0 ? (deltaCMDiscount / investment) * 100 : 0;

  const breakevenVolumeIncreasePercent = newCM > 0 ? ((cm / newCM) - 1) * 100 : Infinity;

  const adBreakevenUnits = cm > 0 ? i.adBudget / cm : Infinity;
  const adBreakevenPercent = i.baseVolume > 0 ? (adBreakevenUnits / i.baseVolume) * 100 : Infinity;

  const addedUnitsAd = i.baseVolume * (i.expectedAdVolumeIncrease / 100);
  const deltaCMAd = addedUnitsAd * cm;
  const adROI = i.adBudget > 0 ? ((deltaCMAd - i.adBudget) / i.adBudget) * 100 : 0;

  const roiDifference = adROI - discountROI;

  return {
    cm, cmPercent,
    newPriceAfterDiscount: newPrice,
    newCMAfterDiscount: newCM,
    newCMPercentAfterDiscount: newCMPercent,
    gainFromNewSalesDiscount,
    lossOnBaseVolume,
    deltaCMDiscount,
    discountROI,
    breakevenVolumeIncreasePercent,
    adBreakevenUnits,
    adBreakevenPercent,
    deltaCMAd,
    adROI,
    roiDifference,
  };
}

export function fmt(n: number): string {
  if (!isFinite(n)) return "∞";
  return n.toLocaleString("ru-RU", { maximumFractionDigits: 1 });
}

export function fmtInt(n: number): string {
  if (!isFinite(n)) return "∞";
  return Math.round(n).toLocaleString("ru-RU");
}

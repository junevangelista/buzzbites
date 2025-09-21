export const calculateEstimatedReach = (
  locationCount: number, 
  interestCount: number, 
  ageRange: [number, number]
): number => {
  return Math.floor(
    locationCount * 50000 * 
    (interestCount > 0 ? 0.3 : 1) *
    ((ageRange[1] - ageRange[0]) / 47)
  );
};

export const calculateCampaignMetrics = (budget: number, duration: number) => {
  const costPerDay = budget / duration;
  const estimatedClicks = Math.floor(budget * 20);
  const estimatedImpressions = Math.floor(budget * 1000);
  
  return {
    costPerDay,
    estimatedClicks,
    estimatedImpressions,
    totalBudget: budget * duration
  };
};
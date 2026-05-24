export function calcDaysOwned(purchaseDate: string): number {
  const purchase = new Date(purchaseDate + "T00:00:00");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diffTime = today.getTime() - purchase.getTime();
  return Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
}

export function calcDailyCost(price: number, daysOwned: number): string {
  return (price / daysOwned).toFixed(2);
}

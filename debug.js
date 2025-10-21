function guidedPractice() {
  log("info", "Starting Guided Practice...");

  const prices = [12, 15, 18, 20];

  log("info", `First item: ${prices[0]}`);
  log("info", `Second item: ${prices[1]}`)
  log("info", `Third item: ${prices[2]}`);
  log("info", `Fourth item: ${prices[5]}`); 

  // Opportunity to **Comment** to understand error handling
  try {
    let average = prices.reduce((a, b) => a + b, 0) / prices.length;
    log("info", `Average price: ${average}`);
  } catch (err) {
    log("error", `Calculation failed: ${err.message}`);
  }

  log("info", "Guided Practice complete.");
}
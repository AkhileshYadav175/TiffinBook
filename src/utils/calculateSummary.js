export function calculateSummary(entries) {
  let subah = 0;
  let shaam = 0;

  entries.forEach((e) => {
    if (e.time === "subah") subah += e.qty;
    if (e.time === "shaam") shaam += e.qty;
  });

  return {
    subah,
    shaam,
    total: subah + shaam,
  };
}

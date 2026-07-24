export async function getHolidays(year) {
  const response = await fetch(
    `https://date.nager.at/api/v3/PublicHolidays/${year}/IN`
  );

  console.log("Status:", response.status);

  const text = await response.text();
  console.log(text);

  return JSON.parse(text);
}
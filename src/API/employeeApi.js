export async function getEmployee() {
  const response = await fetch("https://randomuser.me/api/");

  if (!response.ok) {
    throw new Error("Failed to fetch employee");
  }

  const data = await response.json();
  return data.results[0];
}
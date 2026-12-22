const temp = document.getElementById("temperature");
const hum = document.getElementById("humidity");
const time = document.getElementById("timestamp");
const table = document.getElementById("readingsTable");
const status = document.getElementById("status");
const button = document.getElementById("fetchButton");

async function refresh() {
  const current = await fetch("/api/readings/current").then(r => r.json());

  if (current) {
    temp.textContent = current.temperature;
    hum.textContent = current.humidity;
    time.textContent = new Date(current.timestamp).toLocaleString();
  }

  const readings = await fetch("/api/readings/last24").then(r => r.json());
  table.innerHTML = "";

  readings.forEach(r => {
    const row = table.insertRow();
    row.insertCell().textContent = new Date(r.timestamp).toLocaleString();
    row.insertCell().textContent = r.temperature + " °C";
    row.insertCell().textContent = r.humidity + " %";
  });
}

button.addEventListener("click", async () => {
  button.disabled = true;
  status.textContent = "Fetching...";
  try {
    const response = await fetch("/api/readings/fetch-now", {
      method: "POST"
    });
    if (!response.ok) throw new Error();
    await refresh();
    status.textContent = "Measurement saved successfully!";
  } catch {
    status.textContent = "Unable to fetch weather data.";
  }
  button.disabled = false;
});

refresh();

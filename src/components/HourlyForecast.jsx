import React, { useEffect, useMemo, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { fetchForecast } from "../utils/api";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const HourlyForecast = ({ data }) => {
  const [hourly, setHourly] = useState([]);

  useEffect(() => {
    if (!data || !data.name) return;
    let ignore = false; // drop stale responses if the city changes mid-flight

    fetchForecast(data.name)
      .then((json) => {
        if (!ignore && json.list) setHourly(json.list.slice(0, 8));
      })
      .catch((err) => console.error("Error fetching hourly forecast:", err));

    return () => {
      ignore = true;
    };
  }, [data]);

  const chartData = useMemo(
    () => ({
      labels: hourly.map((h) => h.dt_txt.split(" ")[1].slice(0, 5)),
      datasets: [
        {
          label: "Temperature (°C)",
          data: hourly.map((h) => h.main.temp),
          borderColor: "#ffa85c",
          backgroundColor: "rgba(255,168,92,0.3)",
          tension: 0.4,
        },
      ],
    }),
    [hourly]
  );

  if (!hourly.length) {
    return <p style={{ textAlign: "center" }}></p>;
  }

  return (
    <div style={{ maxWidth: "1165px", margin: "2rem auto", background: "#E8E8E8", padding: "1rem", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
      <h3>Hourly forecast for {data.name}</h3>
      <Line key={data.name} data={chartData} />
    </div>
  );
};

export default HourlyForecast;

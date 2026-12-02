import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { fetchForecast } from "../utils/api";

const Wrapper = styled.section`
  background: #f2f2f2;
  border-radius: 12px;
  padding: 2rem;
  margin: 2rem auto;
  max-width: 1140px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
`;

const Title = styled.h3`
  margin-bottom: 1rem;
  text-align: left;
`;

const Table = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  align-items: center;
  background: #fff;
  border-radius: 10px;
  overflow: hidden;
`;

const Row = styled.div`
  display: contents;
  & > div {
    padding: 0.8rem 1rem;
    border-bottom: 1px solid #ddd;
    text-align: center;
  }
  &:last-child > div {
    border-bottom: none;
  }
`;

const Cell = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
`;

const Icon = styled.img`
  width: 18px;
  height: 18px;
`;

const toDailyAverages = (list) => {
  const days = {};
  list.forEach((item) => {
    const day = item.dt_txt.split(" ")[0];
    (days[day] ||= []).push({
      temp: item.main.temp,
      icon: item.weather[0].icon,
      desc: item.weather[0].description,
    });
  });

  return Object.entries(days)
    .map(([day, entries]) => ({
      day: new Date(day).toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      }),
      temp: (entries.reduce((a, b) => a + b.temp, 0) / entries.length).toFixed(1),
      icon: entries[0].icon,
      desc: entries[0].desc,
    }))
    .slice(0, 5);
};

const WeeklyForecast = ({ data }) => {
  const [weekly, setWeekly] = useState([]);

  useEffect(() => {
    if (!data || !data.name) return;
    let ignore = false;

    fetchForecast(data.name)
      .then((json) => {
        if (!ignore && json.list) setWeekly(toDailyAverages(json.list));
      })
      .catch((err) => console.error("Error fetching weekly forecast:", err));

    return () => {
      ignore = true;
    };
  }, [data]);

  if (!weekly.length) {
    return <p style={{ textAlign: "center" }}></p>;
  }

  return (
    <Wrapper>
      <Title>5-day forecast</Title>
      <Table>
        {weekly.map((day, i) => (
          <Row key={i}>
            <Cell>{day.day}</Cell>
            <Cell>
              <Icon
                src={`https://openweathermap.org/img/wn/${day.icon}.png`}
                alt={day.desc}
                width="18"
                height="18"
                loading="lazy"
              />
            </Cell>
            <Cell>{day.temp}°C</Cell>
            <Cell>{day.desc}</Cell>
          </Row>
        ))}
      </Table>
    </Wrapper>
  );
};

export default WeeklyForecast;

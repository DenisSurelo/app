import React, { useState, useEffect, useCallback, memo, lazy, Suspense } from "react";
import styled from "styled-components";
import WeatherDetails from "./WeatherDetails";
import { fetchCurrent } from "../utils/api";
import WeeklyForecast from "./WeeklyForecast";

// Chart.js (~70 KB gzip) is only needed once someone opens an hourly chart
const HourlyForecast = lazy(() => import("./HourlyForecast"));


const CardsWrapper = styled.section`
  display: flex;
  justify-content: center;
  gap: 2rem;
  flex-wrap: wrap;
  margin: 2rem auto;
  max-width: 1200px;
  
`;
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
font-family: "DM Sans", sans-serif;
  background: #f2f2f2;
  border-radius: 12px;
  padding: 1.5rem;
  width: 250px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  transition: transform 0.2s ease;
  
  &:hover {
    transform: scale(1.03);
  }
`;

const Icon = styled.img`
  width: 70px;
  height: 70px;
`;

const Temp = styled.h3`
  margin: 0.5rem 0;
  font-size: 1.5rem;
`;

const Actions = styled.div`
  display: flex;
  justify-content: space-around;
  align-items: center;
  margin-top: 1rem;
`;

const ActionButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.2rem;
  transition: color 0.2s ease;
  &:hover {
    color: #ffa85c;
  }
`;

const SeeMore = styled.button`
  background: #ffa85c;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  color: #fff;
  font-size: 10px;


`;






const STORAGE_KEY = "recentCities";

const loadRecent = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
};

// memo: toggling one card's favorite no longer re-renders every other card
const CityCard = memo(function CityCard({
  city, onHourly, onWeekly, onDetails, onRefresh, onFavorite, onDelete,
}) {
  return (
    <Card>
      <SeeMore onClick={() => onHourly(city)}>Hourly forecast</SeeMore>
      <SeeMore onClick={() => onWeekly(city)}>Weekly forecast</SeeMore>
      <h4>{city.name}</h4>
      <p>{city.sys.country}</p>
      <p>{new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</p>
      <Icon
        src={`https://openweathermap.org/img/wn/${city.weather[0].icon}@2x.png`}
        alt={city.weather[0].description}
        width="70"
        height="70"
        loading="lazy"
        decoding="async"
      />
      <Temp>{Math.round(city.main.temp)}°C</Temp>
      <p>{city.weather[0].main}</p>

      <Actions>
        <ActionButton onClick={() => onRefresh(city)}>🔄</ActionButton>
        <ActionButton onClick={() => onFavorite(city)}>
          {city.favorite ? "❤️" : "🤍"}
        </ActionButton>
        <SeeMore onClick={() => onDetails(city)}>See more</SeeMore>
        <ActionButton onClick={() => onDelete(city)}>🗑️</ActionButton>
      </Actions>
    </Card>
  );
});

const WeatherCard = ({ data }) => {
  const [recent, setRecent] = useState(loadRecent); // lazy init: no extra effect + render
  const [selectedCity, setSelectedCity] = useState(null);
  const [selectedHourly, setSelectedHourly] = useState(null);
  const [selectedWeekly, setSelectedWeekly] = useState(null);

  // single place that persists; previously localStorage was written from inside
  // setState updaters (side effects there run twice in StrictMode)
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recent));
  }, [recent]);

  useEffect(() => {
    if (data && data.name) {
      setRecent((prev) => {
        const updated = [data, ...prev.filter((item) => item.name !== data.name)];
        const favorites = updated.filter((item) => item.favorite);
        const nonFavorites = updated.filter((item) => !item.favorite).slice(0, 3 - favorites.length);
        return [...favorites, ...nonFavorites];
      });
    }
  }, [data]);

  const handleRefresh = useCallback(async (city) => {
    try {
      const newData = await fetchCurrent(city.name, { force: true });
      setRecent((prev) =>
        prev.map((item) =>
          item.name === city.name ? { ...newData, favorite: item.favorite } : item
        )
      );
    } catch (err) {
      console.error("Error refreshing:", err);
    }
  }, []);

  const handleFavorite = useCallback((city) => {
    setRecent((prev) =>
      prev.map((item) =>
        item.name === city.name ? { ...item, favorite: !item.favorite } : item
      )
    );
  }, []);

  const handleDelete = useCallback((city) => {
    setRecent((prev) => prev.filter((item) => item.name !== city.name));
    setSelectedCity((c) => (c?.name === city.name ? null : c));
    setSelectedHourly((c) => (c?.name === city.name ? null : c));
    setSelectedWeekly((c) => (c?.name === city.name ? null : c));
  }, []);

  return (
    <>
      <CardsWrapper>
        {recent.map((city) => (
          <CityCard
            key={city.id ?? city.name}
            city={city}
            onHourly={setSelectedHourly}
            onWeekly={setSelectedWeekly}
            onDetails={setSelectedCity}
            onRefresh={handleRefresh}
            onFavorite={handleFavorite}
            onDelete={handleDelete}
          />
        ))}
      </CardsWrapper>

      {selectedCity && <WeatherDetails data={selectedCity} />}
      {selectedHourly && (
        <Suspense fallback={null}>
          <HourlyForecast data={selectedHourly} />
        </Suspense>
      )}
      {selectedWeekly && <WeeklyForecast data={selectedWeekly} />}
    </>
  );
};

export default WeatherCard;

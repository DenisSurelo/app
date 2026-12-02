import React from "react";
import styled from "styled-components";
import tempIcon from "../assets/temp.png";
import humidityIcon from "../assets/cloud.png";
import pressureIcon from "../assets/Pa.png";
import windIcon from "../assets/wind.png";
import visibilityIcon from "../assets/visibility.png";

const DetailsWrapper = styled.section`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: 1rem;
  background: #f2f2f2;
  border-radius: 12px;
  padding: 2rem;
  margin: 2rem auto;
  max-width: 1140px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  font-family: "DM Sans", sans-serif;

`;

const Box = styled.div`
  background: #D9D9D9;
  border-radius: 10px;
  padding: 1rem;
  text-align: center;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
  
`;

const Icon = styled.img`
  width: 85px;
  height: 85px;
  margin-bottom: 0.5rem;
`;

const Label = styled.h4`
  margin-bottom: 0.5rem;
`;

const WeatherDetails = ({ data }) => {
  if (!data || !data.main) return null;

  return (
    <DetailsWrapper>
      <Box>
        <Label>Feels like</Label>
        <h2>{Math.round(data.main.feels_like)}°C</h2>
        <Icon src={tempIcon} alt="Temperature" />
      </Box>
      <Box>
        <Label>Min °C</Label>
        <h2>{Math.round(data.main.temp_min)}°C</h2>
        <label>Max °C</label>
        <h2>{Math.round(data.main.temp_max)}°C</h2>
      </Box>
      <Box>
        <Label>Humidity</Label>
        <h2>{data.main.humidity}%</h2>
        <Icon src={humidityIcon} alt="Humidity" />
      </Box>
      <Box>
        <Label>Pressure</Label>
        <h2>{data.main.pressure} hPa</h2>
        <Icon src={pressureIcon} alt="Pressure" />
      </Box>
      <Box>
        <Label>Wind speed</Label>
        <h2>{data.wind.speed} m/s</h2>
         <Icon src={windIcon} alt="Wind speed" />
      </Box>
      <Box>
        <Label>Visibility</Label>
        <h2>{data.visibility ? `${data.visibility} m` : "Unlimited"}</h2>
        <Icon src={visibilityIcon} alt="Visibility" />
      </Box>
    </DetailsWrapper>
  );
};

export default WeatherDetails;

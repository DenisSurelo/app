import React, { useMemo, useState } from "react";
import {
  HeroSection, HeroImage, Overlay, Content, Title, InfoWrapper, Divider,
  SearchWrapper, Input, SearchButton, Paragraph, DataA,
} from "./styles/Hero.styled";
import { fetchCurrent } from "../utils/api";
import hero640 from "../assets/hero-640.webp";
import hero1024 from "../assets/hero-1024.webp";
import hero1440 from "../assets/hero-1440.webp";

const Hero = ({ setResult }) => {
  const [query, setQuery] = useState("");

  // computed once, not on every keystroke
  const { month, year, day, weekday } = useMemo(() => {
    const d = new Date();
    return {
      month: d.toLocaleString("en-US", { month: "long" }),
      year: d.getFullYear(),
      day: d.getDate(),
      weekday: d.toLocaleString("en-US", { weekday: "long" }),
    };
  }, []);

  const handleSearch = async () => {
    if (!query.trim()) return;
    try {
      const data = await fetchCurrent(query);
      // new object so WeatherCard's effect re-runs even when the response is cached
      setResult({ ...data });
    } catch (err) {
      console.error("Error fetching city:", err);
    }
  };

  return (
    <HeroSection>
      {/* LCP element: real <img> so the browser can discover/prioritise it early */}
      <HeroImage
        src={hero1440}
        srcSet={`${hero640} 640w, ${hero1024} 1024w, ${hero1440} 1440w`}
        sizes="100vw"
        alt=""
        fetchPriority="high"
        decoding="async"
      />
      <Overlay />
      <Content>
        <Title>Weather dashboard</Title>
        <InfoWrapper>
          <Paragraph>
            Create your personal list of favorite cities and always be aware of the weather.
          </Paragraph>
          <Divider />
          <DataA>
            {month} {year} <br /> {weekday}, {day}
          </DataA>
        </InfoWrapper>
        <SearchWrapper>
          <Input
            placeholder="Search location..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <SearchButton onClick={handleSearch}>🔍</SearchButton>
        </SearchWrapper>
      </Content>
    </HeroSection>
  );
};

export default Hero;

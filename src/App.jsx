import React, { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import WeatherCard from "./components/WeatherCard";
import NewsSection from "./components/NewsSection";
import GallerySlider from "./components/GallerySlider";
import Footer from "./components/Footer";

function App() {
  const [weatherData, setWeatherData] = useState(null);

  return (
    <>
      <Header />
      <Hero setResult={setWeatherData} />
      <WeatherCard data={weatherData} />
      <NewsSection />
      <GallerySlider />
      <Footer />
    </>
  );
}

export default App;

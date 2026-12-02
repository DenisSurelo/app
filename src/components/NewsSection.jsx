import React, { useState } from "react";
import styled from "styled-components";
import { unsplash } from "../utils/images";

const Section = styled.section`
  max-width: 1100px;
  margin: 2rem auto;
  padding: 1rem;
`;

const Title = styled.h3`
  margin-bottom: 1.5rem;
  font-size: 1.4rem;
  font-weight: 600;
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
  background: #fff;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  transition: transform 0.2s ease;
  &:hover {
    transform: scale(1.02);
  }
`;

const Image = styled.img`
  width: 100%;
  height: 180px;
  object-fit: cover;
`;

const Caption = styled.p`
  padding: 0.8rem 1rem;
  font-size: 0.95rem;
`;




const Button = styled.button`
  background: #ffa85c;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 0.6rem 1.2rem;
  font-weight: 600;
  cursor: pointer;
  margin-top: 1.5rem;
  display: block;
  margin-left: auto;
  margin-right: auto;
`;

const allNews = [
  { img: "photo-1605460375648-278bcbd579a6", text: "Cat interrupts morning coffee on sunny Washington morning" },
  { img: "photo-1607746882042-944635dfe10e", text: "New study finds dogs pay more attention to women" },
  { img: "photo-1507149833265-60c372daea22", text: "Parrots learn to mimic human laughter" },
  { img: "photo-1518717758536-85ae29035b6d", text: "Hamsters enjoy running marathons on wheels" },
  { img: "photo-1525253086316-d0c936c814f8", text: "Cats secretly rule the household, study claims" },
  { img: "photo-1517849845537-4d257902454a", text: "Dogs recognize human emotions better than expected" },
  { img: "photo-1558788353-f76d92427f16", text: "Rescue shelters report record adoptions this year" },
  { img: "photo-1517423440428-a5a00ad493e8", text: "Morning walks with pets improve mental health" },
  { img: "photo-1508672019048-805c876b67e2", text: "Study shows cats can mimic human behavior" },
  { img: "photo-1517841905240-472988babdf9", text: "Dogs help reduce stress in workplaces" },
  { img: "photo-1543852786-1cf6624b9987", text: "Pet owners live longer, research suggests" },
  { img: "photo-1518020382113-a7e8fc38eac9", text: "Cats and dogs can be best friends, experts say" },
];

const NewsSection = () => {
  const [visibleCount, setVisibleCount] = useState(4);

  const handleShowMore = () => {
    setVisibleCount((prev) => (prev < 12 ? prev + 4 : prev));
  };

  const visibleNews = allNews.slice(0, visibleCount);

  return (
    <Section>
      <Title>Interacting with our pets</Title>
      <Grid>
        {visibleNews.map((item, i) => (
          <Card key={i}>
            <Image
              src={unsplash(item.img, 480)}
              alt={item.text}
              width="480"
              height="180"
              loading="lazy"
              decoding="async"
            />
            <Caption>{item.text}</Caption>
          </Card>
        ))}
      </Grid>
      {visibleCount < 12 && <Button onClick={handleShowMore}>See more</Button>}
    </Section>
  );
};

export default NewsSection;

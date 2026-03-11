import React, { useState } from "react";

const titles = [
  "AI Engineer",
  "Full-Stack Developer",
  "Machine Learning Architect",
  "Creative Technologist",
];

const HeroSection = () => {
  const [titleIndex, setTitleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  return <div>HeroSection</div>;
};

export default HeroSection;

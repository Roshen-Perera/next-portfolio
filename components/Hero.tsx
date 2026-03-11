import React, { useState } from "react";

const titles = [
  "AI Engineer",
  "Full-Stack Developer",
  "Machine Learning Architect",
  "Creative Technologist",
];

const Hero = () => {
  const [titleIndex, setTitleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  return <div>Hero</div>;
};

export default Hero;

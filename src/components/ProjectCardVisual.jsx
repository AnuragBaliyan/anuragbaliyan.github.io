import React from "react";
const motorcycle = "/images/projects/royal-enfield.webp";
const warehouse = "/images/projects/redington-online.webp";
const car = "/images/projects/citroen-india.webp";
const royalEnfield = "/images/logos/royal-enfield.svg";
const redington = "/images/logos/redington.svg";
const citroen = "/images/logos/citroen.svg";

const visuals = {
  hincol: {
    image: "/images/projects/hincol.webp",
    logo: "/images/logos/hincol.png",
    alt: "Bitumen storage tanks and pipes in afternoon light",
  },
  "vedanta-black-mountain": {
    image: "/images/projects/vedanta-black-mountain.webp",
    logo: "/images/logos/vedanta.png",
    alt: "A mining conveyor in an arid mountain landscape",
  },
  "royal-enfield": {
    image: motorcycle,
    logo: royalEnfield,
    alt: "A burgundy roadster on a Himalayan mountain road",
  },
  "redington-online": {
    image: warehouse,
    logo: redington,
    alt: "Shelves of electronics in a distribution centre",
  },
  "citroen-india": {
    image: car,
    logo: citroen,
    alt: "A pale blue Citroën on a winding road",
  },
};

export default function ProjectCardVisual({ slug }) {
  const { image, logo, alt } = visuals[slug];
  return (
    <div className={"project-cover cover-" + slug}>
      <img
        className="project-photo"
        src={image}
        alt={alt}
        loading="lazy"
        width="1280"
        height="720"
      />
      <img className="client-logo" src={logo} alt="" aria-hidden="true" />
    </div>
  );
}

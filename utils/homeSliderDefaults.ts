import bannerImage from "@/assets/images/homepage/side-images.png";
import lawsImage from "@/assets/images/homepage/Banner-Three.png";
import bannerTwo from "@/assets/images/homepage/Banner-Two.png";
import bannerThree from "@/assets/images/homepage/Integrity.png";
const staticContent = {
  line1: "Understand",
  line2: "Workplace",
  subtitle: "Keep It Right",
};

const originals = [
  {
    highlight: "Laws.",
    description:
      "Cohere Consultants LLP- Expert legal advisory on workplace safety, PoSH compliance, and corporate ethics—ensuring safer, inclusive work environments.",
    image: lawsImage,
  },
  {
    highlight: "Clearly.",
    description:
      "Cohere Consultants LLP- Expert legal advisory on workplace safety, PoSH compliance, and corporate ethics—ensuring safer, inclusive work environments.",
    image: bannerTwo,
  },
  {
    highlight: "Integrity.",
    description:
      "Cohere Consultants LLP- Expert legal advisory on workplace safety, PoSH compliance, and corporate ethics—ensuring safer, inclusive work environments.",
    image: bannerThree,
  },
  {
    highlight: "Cultures.",
    description:
      "Cohere Consultants LLP- Expert legal advisory on workplace safety, PoSH compliance, and corporate ethics—ensuring safer, inclusive work environments.",
    image: bannerImage,
  },
];


export const defaultSlides = originals.map(({image,...slide}, index) => ({
  ...staticContent, ...slide, _id: "banner-" + index, position: index + 1,
  primaryLabel: "Schedule a Consultation", primaryHref: "/contact-us#enquiryform",
  secondaryLabel: "Explore Cohere Resolve", secondaryHref: "/our-products#cohere-resolve",
  image: image.src, width: image.width, height: image.height,
}));

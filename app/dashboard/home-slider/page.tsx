import { getSlides } from "@/utils/models/HomeSlide";
import SliderEditor from "./SliderEditor";

export const dynamic = "force-dynamic";

export default async function HomeSliderPage() {
  return <SliderEditor slides={await getSlides()} />;
}

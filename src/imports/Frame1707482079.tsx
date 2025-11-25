import imgBusinessProfessionalsLookingUpwardsWithFuturisticCityscape3 from "figma:asset/84667eafbef85e74fd2961bdfd69a79d40c21bf2.png";
import img873983 from "figma:asset/daccb63ca2194fe918d13a848f57148d27206835.png";
import { imgBusinessProfessionalsLookingUpwardsWithFuturisticCityscape2, img873982 } from "./svg-b16u9";

function Group1() {
  return (
    <div className="absolute contents left-0 top-0">
      <div className="absolute h-[622px] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_199px] mask-size-[551px_423px] top-[-199px] w-[551px]" data-name="business-professionals-looking-upwards-with-futuristic-cityscape 2" style={{ maskImage: `url('${imgBusinessProfessionalsLookingUpwardsWithFuturisticCityscape2}')` }}>
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgBusinessProfessionalsLookingUpwardsWithFuturisticCityscape3} />
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute bottom-0 contents h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] left-0 mix-blend-soft-light w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]">
      <div className="absolute bottom-0 h-[595px] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px] mask-size-[690px_595px] mix-blend-soft-light w-[690px]" data-name="87398 2" style={{ maskImage: `url('${img873982}')` }}>
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={img873983} />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="bg-black h-[595px] overflow-clip relative rounded-[15px] shrink-0 w-[551px]" data-name="Container">
      <Group1 />
      <div className="absolute bottom-0 flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[-24.5px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "561.984375", "--transform-inner-height": "867.984375" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="h-[868px] rounded-[21px] w-[562px]" data-name="cropped-Darren-Winters-Banner-original-8" />
        </div>
      </div>
      <Group />
    </div>
  );
}

export default function Frame() {
  return (
    <div className="content-stretch flex flex-col gap-[31px] items-start justify-center relative size-full">
      <Container />
    </div>
  );
}
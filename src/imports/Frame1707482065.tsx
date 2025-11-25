import img873983 from "figma:asset/daccb63ca2194fe918d13a848f57148d27206835.png";
import { img873982 } from "./svg-ye2zb";

function Group() {
  return (
    <div className="absolute contents left-[-0.03px] top-[0.34px]">
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-0 top-[0.41px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "1919.5", "--transform-inner-height": "1920" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="h-[1920px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.028px_-0.064px] mask-size-[1920px_1747.59px] relative w-[1919.53px]" data-name="87398 2" style={{ maskImage: `url('${img873982}')` }}>
            <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={img873983} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-[-0.03px] top-[0.34px]">
      <Group />
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute bg-white box-border content-stretch flex gap-[10px] h-[62px] items-center justify-center left-1/2 p-[10px] rounded-[77px] top-[915px] translate-x-[-50%] w-[422px]">
      <p className="font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[68.134px] relative shrink-0 text-[#353535] text-[24px] text-nowrap tracking-[-1px] whitespace-pre">Book Your Discovery Call Today</p>
    </div>
  );
}

export default function Frame1() {
  return (
    <div className="bg-gradient-to-r from-[#000000] relative size-full to-[#000000]">
      <div className="absolute h-[899px] left-1/2 top-[977px] translate-x-[-50%] w-[2216px]">
        <div className="absolute inset-[-40.71%_-16.52%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2948 1631">
            <g filter="url(#filter0_f_3_1691)" id="Ellipse 1113">
              <ellipse cx="1474" cy="815.5" fill="url(#paint0_linear_3_1691)" rx="1108" ry="449.5" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1631" id="filter0_f_3_1691" width="2948" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_3_1691" stdDeviation="183" />
              </filter>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_3_1691" x1="649.413" x2="2054.48" y1="246.719" y2="516.567">
                <stop stopColor="#009688" />
                <stop offset="1" stopColor="#42A5F5" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <Group1 />
      <Frame />
    </div>
  );
}
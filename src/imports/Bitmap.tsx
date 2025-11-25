import imgMask from "figma:asset/e9860811506a5f0f273e0840012ce632fdd9d37d.png";
import imgMask1 from "figma:asset/d3020eb7813fdc38143f08715847934db60745d2.png";

export default function Bitmap() {
  return (
    <div className="relative size-full" data-name="Bitmap">
      <div className="absolute h-[607px] left-[167px] top-0 w-[273px]" data-name="Mask">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[112.52%] left-[-212.55%] max-w-none top-0 w-[375.27%]" src={imgMask} />
        </div>
      </div>
      <div className="absolute h-[607px] left-0 top-0 w-[440px]" data-name="Mask">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[112.52%] left-[-93.92%] max-w-none top-0 w-[232.84%]" src={imgMask1} />
        </div>
      </div>
    </div>
  );
}
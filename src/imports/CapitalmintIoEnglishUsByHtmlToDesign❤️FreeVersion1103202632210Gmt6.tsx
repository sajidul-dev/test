import clsx from "clsx";
import svgPaths from "./svg-t56m926bxj";
import img1920WLight from "figma:asset/d9c32dd302eb9b37f3f1ce9a81ee57c731bca86e.png";
import imgBackground from "figma:asset/b5c826139111cd2f998071fec30f2cc412268aaf.png";
import imgTrustPilotLogoPng from "figma:asset/bae3426cdb7468f8c933d7db2c6741fa8e9093ca.png";
import imgImage from "figma:asset/89d66ab46239089916f198b531cf2928dd087ae0.png";
import imgBackgroundOverlay from "figma:asset/fb87bf8f283d9f7229b5dc766aa6c2fbaa834ccd.png";
import imgBackgroundBorder from "figma:asset/35b2ce1f288ae9c69f31b20743c48b3bd6351c85.png";
import imgImage1 from "figma:asset/2efc70c33f4ba896ff59657e440b11bc022b0610.png";
import imgImage2 from "figma:asset/7eb2c4538d66056e43c2635d61e467bcbffc1eb8.png";
import imgImage3 from "figma:asset/3a6cab79e66786f8a4e2e67b9c52944836d2e1af.png";
import imgBackground1 from "figma:asset/f9e2896e1cd0a13c1b7551fc48d70b9cb1b896d5.png";
import imgCardIcons2300X54Webp from "figma:asset/ef2248a2be23609d553856f9aba0e151424ccd4a.png";
import { imgBorder, imgBorder1, imgBorder2 } from "./svg-zhqz4";
type MarginBackgroundImage1Props = {
  text: string;
  text1: string;
};

function MarginBackgroundImage1({ children, text, text1 }: React.PropsWithChildren<MarginBackgroundImage1Props>) {
  return (
    <div className="relative shrink-0 w-full">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[7px] relative w-full">
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
          <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[26.4px] relative shrink-0 text-[#d2d7dc] text-[16px] w-full">
            <p className="mb-0">{text}</p>
            <p>{text1}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function MarginBackgroundImage({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 w-full">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[15px] relative w-full">{children}</div>
    </div>
  );
}
type BackgroundImage13Props = {
  additionalClassNames?: string;
};

function BackgroundImage13({ children, additionalClassNames = "" }: React.PropsWithChildren<BackgroundImage13Props>) {
  return (
    <div className={clsx("relative shrink-0", additionalClassNames)}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">{children}</div>
    </div>
  );
}
type BackgroundImage12Props = {
  additionalClassNames?: string;
};

function BackgroundImage12({ children, additionalClassNames = "" }: React.PropsWithChildren<BackgroundImage12Props>) {
  return (
    <div className={clsx("relative shrink-0", additionalClassNames)}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">{children}</div>
    </div>
  );
}
type BackgroundImage11Props = {
  text: string;
};

function BackgroundImage11({ children, text }: React.PropsWithChildren<BackgroundImage11Props>) {
  return (
    <div className="relative rounded-[3px] self-stretch shrink-0">
      <div className="content-stretch flex flex-col h-full items-start px-[2px] py-px relative">
        <div style={{ fontVariationSettings: "'wdth' 100" }} className="flex flex-col font-['Roboto:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#dbdbdb] text-[14px] whitespace-nowrap">
          <p className="leading-[normal]">{text}</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundImage10({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[18px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        {children}
      </svg>
    </div>
  );
}

function BackgroundImage9({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 w-[134px]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative w-full">{children}</div>
    </div>
  );
}
type BackgroundImage8Props = {
  additionalClassNames?: string;
};

function BackgroundImage8({ children, additionalClassNames = "" }: React.PropsWithChildren<BackgroundImage8Props>) {
  return (
    <div className={clsx("absolute left-0 rounded-[12px] top-0", additionalClassNames)}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[12px]">{children}</div>
    </div>
  );
}

function BackgroundImage7({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[20px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        {children}
      </svg>
    </div>
  );
}
type BackgroundImage6Props = {
  additionalClassNames?: string;
};

function BackgroundImage6({ children, additionalClassNames = "" }: React.PropsWithChildren<BackgroundImage6Props>) {
  return (
    <div className={clsx("relative shrink-0", additionalClassNames)}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start max-w-[inherit] relative">{children}</div>
    </div>
  );
}

function BackgroundImage5({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[rgba(97,206,112,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">{children}</div>
    </div>
  );
}

function BackgroundImage4({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="h-[22.844px] relative shrink-0 w-[20px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 22.8438">
        {children}
      </svg>
    </div>
  );
}
type BackgroundImage3Props = {
  additionalClassNames?: string;
};

function BackgroundImage3({ children, additionalClassNames = "" }: React.PropsWithChildren<BackgroundImage3Props>) {
  return (
    <div className={clsx("content-stretch flex flex-col items-start relative shrink-0", additionalClassNames)}>
      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[16px] text-white whitespace-nowrap">
        <p className="leading-[24px]">{children}</p>
      </div>
    </div>
  );
}

function SvgBackgroundImage5({ children }: React.PropsWithChildren<{}>) {
  return (
    <BackgroundImage4>
      <g id="SVG">{children}</g>
    </BackgroundImage4>
  );
}

function DetailsSlotSummaryBackgroundImage({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="bg-gradient-to-b from-[rgba(10,43,18,0.42)] relative rounded-[12px] shrink-0 to-[60%] to-[rgba(10,43,18,0.48)] w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between p-[10px] relative w-full">{children}</div>
      </div>
    </div>
  );
}

function HeadingBackgroundImage({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[45px] text-center text-white whitespace-nowrap">
        <p className="leading-[67.5px]">{children}</p>
      </div>
    </div>
  );
}

function BackgroundBorderOverlayBlurBackgroundImage({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="backdrop-blur-[3.5px] bg-gradient-to-b from-[rgba(5,48,8,0.24)] relative rounded-[45.65px] shrink-0 to-[rgba(2,30,4,0.36)] w-full">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.12)] border-solid inset-0 pointer-events-none rounded-[45.65px]" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[18.5px] relative w-full">{children}</div>
      </div>
    </div>
  );
}
type ContainerBackgroundImage20Props = {
  text: string;
};

function ContainerBackgroundImage20({ children, text }: React.PropsWithChildren<ContainerBackgroundImage20Props>) {
  return (
    <div className="relative self-stretch shrink-0">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex h-full items-center pb-px relative">
          <div className="content-stretch flex flex-col items-start pb-[0.69px] relative shrink-0">
            <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[18px] text-white whitespace-nowrap">
              <p className="leading-[29.7px]">{text}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorderBackgroundImage({ children }: React.PropsWithChildren<{}>) {
  return (
    <BackgroundImage5>
      <div className="content-stretch flex gap-[20px] items-center pb-[16px] pl-[15px] pt-[15px] relative w-full">{children}</div>
    </BackgroundImage5>
  );
}
type BackgroundBorderBackgroundImageProps = {
  text: string;
};

function BackgroundBorderBackgroundImage({ children, text }: React.PropsWithChildren<BackgroundBorderBackgroundImageProps>) {
  return (
    <div className="bg-[#161d15] relative rounded-[5px] self-stretch shrink-0 w-[279.98px]">
      <div aria-hidden="true" className="absolute border border-[rgba(97,206,112,0.27)] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[21px] pr-px py-[4px] relative size-full">
          <BackgroundImage6 additionalClassNames="max-w-[279.9800109863281px]">
            <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-white whitespace-nowrap">
              <p className="leading-[26.4px]">{text}</p>
            </div>
          </BackgroundImage6>
        </div>
      </div>
    </div>
  );
}

function VerticalBorderBackgroundImage({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative">
      <div aria-hidden="true" className="absolute border-[#4a4a4a] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[16px] pr-px relative size-full">{children}</div>
      </div>
    </div>
  );
}

function BackgroundImage2({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <div className="capitalize flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold justify-center leading-[0] relative shrink-0 text-[18px] text-white w-full">
        <p className="leading-[27px]">{children}</p>
      </div>
    </div>
  );
}

function BackgroundImage1({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="content-stretch flex flex-col items-start pl-[5px] relative shrink-0 z-[1]">
      <div className="flex flex-col font-['Manrope:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#d2d7dc] text-[16px] whitespace-nowrap">
        <p className="leading-[26.4px]">{children}</p>
      </div>
    </div>
  );
}
type BackgroundImageProps = {
  additionalClassNames?: string;
};

function BackgroundImage({ children, additionalClassNames = "" }: React.PropsWithChildren<BackgroundImageProps>) {
  return (
    <div className={clsx("h-full relative shrink-0", additionalClassNames)}>
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex h-full items-center justify-center pb-[29.8px] pt-[29.2px] px-[15px] relative">{children}</div>
      </div>
    </div>
  );
}

function SvgBackgroundImage4() {
  return (
    <div className="relative shrink-0 size-[8px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
        <g clipPath="url(#clip0_2_31104)" id="SVG">
          <path d={svgPaths.pfffa680} fill="var(--fill-0, #D2D7DC)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_2_31104">
            <rect fill="white" height="8" width="8" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}
type LinkBackgroundImageAndTextProps = {
  text: string;
};

function LinkBackgroundImageAndText({ text }: LinkBackgroundImageAndTextProps) {
  return (
    <BackgroundImage>
      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#d2d7dc] text-[12px] text-center uppercase whitespace-nowrap">
        <p className="leading-[15.6px]">{text}</p>
      </div>
    </BackgroundImage>
  );
}
type ContainerBackgroundImageAndText10Props = {
  text: string;
};

function ContainerBackgroundImageAndText10({ text }: ContainerBackgroundImageAndText10Props) {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0">
      <div className="flex flex-col font-['Manrope:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#d2d7dc] text-[14px] text-right whitespace-nowrap">
        <p className="leading-[23.1px]">{text}</p>
      </div>
    </div>
  );
}

function SvgBackgroundImage3() {
  return (
    <div className="h-[20px] relative shrink-0 w-[10px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 20">
        <g id="SVG">
          <path d={svgPaths.p3f581c0} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}
type ContainerBackgroundImage19Props = {
  text: string;
  text1: string;
  additionalClassNames?: string;
};

function ContainerBackgroundImage19({ text, text1, additionalClassNames = "" }: ContainerBackgroundImage19Props) {
  return (
    <div className={clsx("content-stretch flex flex-col items-center relative shrink-0 w-[560px]", additionalClassNames)}>
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[24px] relative shrink-0 text-[#d2d7dc] text-[16px] text-center whitespace-nowrap">
        <p className="mb-0">{text}</p>
        <p>{text1}</p>
      </div>
    </div>
  );
}

function ContainerBackgroundImage18() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center pl-[638px] pr-[612px] relative w-full">
          <div className="bg-[#2575fc] h-[4px] relative rounded-[2px] shrink-0 w-[40px]">
            <div className="absolute bg-[#0c5adb] left-[-27px] rounded-[2px] shadow-[9px_0px_0px_0px_#0c5adb,18px_0px_0px_0px_#0c5adb] size-[4px] top-0" data-name="Background+Shadow" />
          </div>
        </div>
      </div>
    </div>
  );
}
type ContainerBackgroundImageAndText9Props = {
  text: string;
};

function ContainerBackgroundImageAndText9({ text }: ContainerBackgroundImageAndText9Props) {
  return <BackgroundImage1>{text}</BackgroundImage1>;
}

function SvgBackgroundImage2() {
  return (
    <BackgroundImage7>
      <g clipPath="url(#clip0_2_31084)" id="SVG">
        <path d={svgPaths.p1ab97900} fill="var(--fill-0, white)" id="Vector" />
      </g>
      <defs>
        <clipPath id="clip0_2_31084">
          <rect fill="white" height="20" width="20" />
        </clipPath>
      </defs>
    </BackgroundImage7>
  );
}

function ImageBackgroundImage() {
  return (
    <BackgroundImage8 additionalClassNames="h-[361.17px] w-[410px]">
      <img alt="" className="absolute h-[47.07%] left-0 max-w-none top-[52.93%] w-full" src={imgImage3} />
    </BackgroundImage8>
  );
}
type ContainerBackgroundImageAndText8Props = {
  text: string;
};

function ContainerBackgroundImageAndText8({ text }: ContainerBackgroundImageAndText8Props) {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0">
      <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#39a751] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[23.1px]">{text}</p>
      </div>
    </div>
  );
}
type HeadingBackgroundImageAndText2Props = {
  text: string;
};

function HeadingBackgroundImageAndText2({ text }: HeadingBackgroundImageAndText2Props) {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0">
      <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold justify-center leading-[0] relative shrink-0 text-[#39a751] text-[45px] text-center whitespace-nowrap">
        <p className="leading-[45px]">{text}</p>
      </div>
    </div>
  );
}

function CircleSvgBackgroundImage() {
  return (
    <div className="relative shrink-0 size-[45px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 45 45">
        <g clipPath="url(#clip0_2_31087)" id="circle.svg">
          <path d={svgPaths.p353c9a00} fill="var(--fill-0, black)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_2_31087">
            <rect fill="white" height="45" width="45" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function SvgBackgroundImage1() {
  return (
    <div className="relative shrink-0 size-[14px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="SVG">
          <path d={svgPaths.p39cbcc00} fill="var(--fill-0, #39A751)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}
type ContainerBackgroundImageAndText7Props = {
  text: string;
};

function ContainerBackgroundImageAndText7({ text }: ContainerBackgroundImageAndText7Props) {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0">
      <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#39a751] text-[0px] text-center whitespace-nowrap">
        <p className="leading-[23.1px] text-[14px]">{text}</p>
      </div>
    </div>
  );
}
type HeadingBackgroundImageAndText1Props = {
  text: string;
};

function HeadingBackgroundImageAndText1({ text }: HeadingBackgroundImageAndText1Props) {
  return <BackgroundImage2>{text}</BackgroundImage2>;
}

function ContainerBackgroundImage17({ text, text1 }: ContainerBackgroundImage17Props) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[26.4px] relative shrink-0 text-[#d2d7dc] text-[16px] w-full">
        <p className="mb-0">{text}</p>
        <p>{text1}</p>
      </div>
    </div>
  );
}
type HeadingBackgroundImageAndTextProps = {
  text: string;
};

function HeadingBackgroundImageAndText({ text }: HeadingBackgroundImageAndTextProps) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold justify-center leading-[0] relative shrink-0 text-[35px] text-white w-full">
        <p className="leading-[52.5px]">{text}</p>
      </div>
    </div>
  );
}
type ContainerBackgroundImageAndText6Props = {
  text: string;
  additionalClassNames?: string;
};

function ContainerBackgroundImageAndText6({ text, additionalClassNames = "" }: ContainerBackgroundImageAndText6Props) {
  return (
    <div className={clsx("content-stretch flex flex-col items-start relative self-stretch shrink-0", additionalClassNames)}>
      <div className="capitalize flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[14px] text-white whitespace-nowrap">
        <p className="leading-[23.1px]">{text}</p>
      </div>
    </div>
  );
}
type ContainerBackgroundImage16Props = {
  additionalClassNames?: string;
};

function ContainerBackgroundImage16({ additionalClassNames = "" }: ContainerBackgroundImage16Props) {
  return (
    <div className={clsx("content-stretch flex items-start relative shrink-0", additionalClassNames)}>
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <div className="h-[9px] relative w-[8px]">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 9">
              <g id="Icon">
                <path d={svgPaths.p16a6ec80} fill="var(--fill-0, white)" id="Vector" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
type ContainerBackgroundImageAndText5Props = {
  text: string;
};

function ContainerBackgroundImageAndText5({ text }: ContainerBackgroundImageAndText5Props) {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[134px] pb-[0.69px] relative shrink-0">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#d2d7dc] text-[15px] uppercase whitespace-nowrap">
        <p className="leading-[29.7px]">{text}</p>
      </div>
    </div>
  );
}

function ContainerBackgroundImage15() {
  return (
    <BackgroundImage9>
      <ContainerBackgroundImageAndText4 text="2x / 5x" />
    </BackgroundImage9>
  );
}

function ContainerBackgroundImage14() {
  return (
    <BackgroundImage9>
      <ContainerBackgroundImageAndText4 text="5 Days" />
    </BackgroundImage9>
  );
}

function ContainerBackgroundImage13() {
  return (
    <BackgroundImage9>
      <ContainerBackgroundImageAndText4 text="6% Trailing" />
    </BackgroundImage9>
  );
}

function ContainerBackgroundImage12() {
  return (
    <BackgroundImage9>
      <ContainerBackgroundImageAndText4 text="3% Trailing" />
    </BackgroundImage9>
  );
}

function ContainerBackgroundImage11() {
  return (
    <BackgroundImage9>
      <ContainerBackgroundImageAndText4 text="—" />
    </BackgroundImage9>
  );
}

function ContainerBackgroundImage10() {
  return (
    <BackgroundImage9>
      <ContainerBackgroundImageAndText4 text="10%" />
    </BackgroundImage9>
  );
}
type ContainerBackgroundImageAndText4Props = {
  text: string;
};

function ContainerBackgroundImageAndText4({ text }: ContainerBackgroundImageAndText4Props) {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[134px] relative shrink-0">
      <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#d2d7dc] text-[16px] whitespace-nowrap">
        <p className="leading-[26.4px]">{text}</p>
      </div>
    </div>
  );
}
type ContainerBackgroundImageAndText3Props = {
  text: string;
};

function ContainerBackgroundImageAndText3({ text }: ContainerBackgroundImageAndText3Props) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold justify-center leading-[0] relative shrink-0 text-[#d2d7dc] text-[16px] uppercase w-full">
        <p className="leading-[26.4px]">{text}</p>
      </div>
    </div>
  );
}
type TabBackgroundImageAndTextProps = {
  text: string;
};

function TabBackgroundImageAndText({ text }: TabBackgroundImageAndTextProps) {
  return (
    <div className="bg-gradient-to-b content-stretch flex from-[rgba(47,153,70,0.51)] items-center justify-center pb-[15.89px] pt-[15.5px] px-[36px] relative rounded-[12px] shrink-0 to-[#0c0c0c] to-[60%]">
      <div aria-hidden="true" className="absolute border border-[#61ce70] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="capitalize flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
        <p className="leading-[26.4px]">{text}</p>
      </div>
    </div>
  );
}
type BackgroundImageAndText1Props = {
  text: string;
};

function BackgroundImageAndText1({ text }: BackgroundImageAndText1Props) {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-white whitespace-nowrap">
        <p className="leading-[26.4px]">{text}</p>
      </div>
    </div>
  );
}
type ContainerBackgroundImageAndText2Props = {
  text: string;
};

function ContainerBackgroundImageAndText2({ text }: ContainerBackgroundImageAndText2Props) {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[279.9800109863281px] relative shrink-0">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#61ce70] text-[12px] uppercase whitespace-nowrap">
        <p className="leading-[19.8px]">{text}</p>
      </div>
    </div>
  );
}
type ContainerBackgroundImage9Props = {
  additionalClassNames?: string;
};

function ContainerBackgroundImage9({ additionalClassNames = "" }: ContainerBackgroundImage9Props) {
  return (
    <div className={clsx("absolute content-stretch flex h-[16px] items-start left-[-7px] top-0", additionalClassNames)}>
      <div className="self-stretch shrink-0 w-[34.52px]" data-name="Rectangle" />
      <div className="self-stretch shrink-0 w-[53.2px]" data-name="Rectangle" />
    </div>
  );
}

function ContainerBackgroundImage8() {
  return (
    <div className="absolute content-stretch flex gap-[4.22px] h-[16px] items-start left-[-7px] top-0">
      <div className="self-stretch shrink-0 w-[41.86px]" data-name="Rectangle" />
      <div className="self-stretch shrink-0 w-[53.2px]" data-name="Rectangle" />
    </div>
  );
}

function XtvcsolSvgBackgroundImage() {
  return (
    <BackgroundImage10>
      <g clipPath="url(#clip0_2_31093)" id="XTVCSOL.svg">
        <path d="M0 0H18V18H0V0Z" fill="url(#paint0_linear_2_31093)" id="Vector" />
        <path d={svgPaths.p36635000} fill="url(#paint1_linear_2_31093)" id="Vector_2" />
        <path d={svgPaths.pe3dba80} fill="url(#paint2_linear_2_31093)" id="Vector_3" />
        <path d={svgPaths.p2e614300} fill="url(#paint3_linear_2_31093)" id="Vector_4" />
      </g>
      <defs>
        <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_2_31093" x1="3.35" x2="21.9" y1="3.12" y2="24.43">
          <stop stopColor="#1A1E21" />
          <stop offset="1" stopColor="#06060A" />
        </linearGradient>
        <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_2_31093" x1="4.35" x2="13.48" y1="7.81" y2="5.12">
          <stop stopColor="#6E73E3" />
          <stop offset="0.32" stopColor="#27E2B7" />
          <stop offset="0.58" stopColor="#27E2B7" />
          <stop offset="1" stopColor="#16FC99" />
        </linearGradient>
        <linearGradient gradientUnits="userSpaceOnUse" id="paint2_linear_2_31093" x1="3.8" x2="14.2" y1="12.68" y2="11.22">
          <stop stopColor="#8654F3" />
          <stop offset="0.34" stopColor="#8654F3" />
          <stop offset="0.57" stopColor="#5865F2" />
          <stop offset="0.95" stopColor="#45B3CE" />
        </linearGradient>
        <linearGradient gradientUnits="userSpaceOnUse" id="paint3_linear_2_31093" x1="4.39" x2="13.81" y1="9" y2="9">
          <stop stopColor="#8654F3" />
          <stop offset="0.47" stopColor="#549AD6" />
          <stop offset="0.93" stopColor="#26D9B2" />
        </linearGradient>
        <clipPath id="clip0_2_31093">
          <rect fill="white" height="18" width="18" />
        </clipPath>
      </defs>
    </BackgroundImage10>
  );
}

function XtvctrumpofSvgBackgroundImage() {
  return (
    <BackgroundImage10>
      <g clipPath="url(#clip0_2_31135)" id="XTVCTRUMPOF.svg">
        <path d="M0 0H18V18H0V0Z" fill="url(#paint0_linear_2_31135)" id="Vector" />
        <path d={svgPaths.p5ec5100} fill="var(--fill-0, #AF7737)" id="Vector_2" />
        <path d={svgPaths.p3bac5380} fill="var(--fill-0, #C69749)" id="Vector_3" />
        <path d={svgPaths.p1b090500} fill="var(--fill-0, #EEB55D)" id="Vector_4" />
        <path d={svgPaths.p33cec600} fill="var(--fill-0, #E8F1FF)" id="Vector_5" />
        <path d={svgPaths.pb6caa00} fill="var(--fill-0, #EEB55D)" id="Vector_6" />
        <path d={svgPaths.p156dbb00} fill="var(--fill-0, #151515)" id="Vector_7" />
        <path d={svgPaths.p1bd5d700} fill="var(--fill-0, #C69749)" id="Vector_8" />
        <path d={svgPaths.p1c7c9840} fill="var(--fill-0, #EEB55D)" id="Vector_9" />
        <path d={svgPaths.p1f47b100} fill="var(--fill-0, #E8F1FF)" id="Vector_10" />
        <path d={svgPaths.p14d2f580} fill="var(--fill-0, #D1D2D1)" id="Vector_11" />
        <path d={svgPaths.p3c22a880} fill="var(--fill-0, #9F9F9F)" id="Vector_12" />
        <path d={svgPaths.p36539a00} fill="var(--fill-0, #878683)" id="Vector_13" />
        <path d={svgPaths.p7533800} fill="var(--fill-0, #E8F1FF)" id="Vector_14" />
        <path d={svgPaths.p368f1400} fill="var(--fill-0, #ECDB98)" id="Vector_15" />
        <path d={svgPaths.p2574bc00} fill="var(--fill-0, #E8F1FF)" id="Vector_16" />
        <path d={svgPaths.p267e6c80} fill="var(--fill-0, #696868)" id="Vector_17" />
        <path d={svgPaths.p357a2b00} fill="var(--fill-0, #9F9F9F)" id="Vector_18" />
        <path d={svgPaths.p12bd4c00} fill="var(--fill-0, #ECDB98)" id="Vector_19" />
        <path d={svgPaths.p3ccc0380} fill="var(--fill-0, #9F9F9F)" id="Vector_20" />
        <path d={svgPaths.p39ee0430} fill="var(--fill-0, #696868)" id="Vector_21" />
        <path d={svgPaths.p121d3800} fill="var(--fill-0, #ECDB98)" id="Vector_22" />
        <path d={svgPaths.p28c46c00} fill="var(--fill-0, #151515)" id="Vector_23" />
        <path d={svgPaths.p19893b00} fill="var(--fill-0, #9F9F9F)" id="Vector_24" />
        <path d={svgPaths.p243d0970} fill="var(--fill-0, #ECDB98)" id="Vector_25" />
        <path d={svgPaths.p39edbe80} fill="var(--fill-0, #878683)" id="Vector_26" />
        <path d={svgPaths.p3e8e5f80} fill="var(--fill-0, #D1D2D1)" id="Vector_27" />
        <path d={svgPaths.p1a2059f2} fill="var(--fill-0, #E7CF88)" id="Vector_28" />
        <path d={svgPaths.p5eb3680} fill="var(--fill-0, #ECDB98)" id="Vector_29" />
        <path d={svgPaths.pb776000} fill="var(--fill-0, #696868)" id="Vector_30" />
        <path d={svgPaths.p33b5ce80} fill="var(--fill-0, #E8F1FF)" id="Vector_31" />
        <path d={svgPaths.p3857df00} fill="var(--fill-0, #696868)" id="Vector_32" />
        <path d={svgPaths.p1c1d0300} fill="var(--fill-0, #1E1E1D)" id="Vector_33" />
        <path d={svgPaths.p30eaaa80} fill="var(--fill-0, #E7CF88)" id="Vector_34" />
        <path d={svgPaths.p2ffa8880} fill="var(--fill-0, #EEB55D)" id="Vector_35" />
        <path d={svgPaths.p3681b100} fill="var(--fill-0, #878683)" id="Vector_36" />
        <path d={svgPaths.p3a287500} fill="var(--fill-0, #E8F1FF)" id="Vector_37" />
        <path d={svgPaths.p287a7f80} fill="var(--fill-0, #878683)" id="Vector_38" />
        <path d={svgPaths.p19855a00} fill="var(--fill-0, #D1D2D1)" id="Vector_39" />
        <path d={svgPaths.p3fb4bb80} fill="var(--fill-0, #E8F1FF)" id="Vector_40" />
        <path d={svgPaths.p1bb632c0} fill="var(--fill-0, #505050)" id="Vector_41" />
        <path d={svgPaths.p1835f30} fill="var(--fill-0, #E8F1FF)" id="Vector_42" />
        <path d={svgPaths.p19107f00} fill="var(--fill-0, #D1D2D1)" id="Vector_43" />
        <path d={svgPaths.p69c9000} fill="var(--fill-0, #9F9F9F)" id="Vector_44" />
        <path d={svgPaths.p3aca95c0} fill="var(--fill-0, #696868)" id="Vector_45" />
        <path d={svgPaths.p2d847300} fill="var(--fill-0, #878683)" id="Vector_46" />
        <path d={svgPaths.p25e1d640} fill="var(--fill-0, #505050)" id="Vector_47" />
        <path d={svgPaths.p28f7f700} fill="var(--fill-0, #E8F1FF)" id="Vector_48" />
        <path d={svgPaths.p37f76c00} fill="var(--fill-0, #010101)" id="Vector_49" />
        <path d={svgPaths.p24e77300} fill="var(--fill-0, #878683)" id="Vector_50" />
        <path d={svgPaths.p1243000} fill="var(--fill-0, #9F9F9F)" id="Vector_51" />
        <path d={svgPaths.pafe000} fill="var(--fill-0, #1E1E1D)" id="Vector_52" />
        <path d={svgPaths.p147871c0} fill="var(--fill-0, #D1D2D1)" id="Vector_53" />
        <path d={svgPaths.p26a57370} fill="var(--fill-0, #9F9F9F)" id="Vector_54" />
        <path d={svgPaths.p1b16b00} fill="var(--fill-0, #878683)" id="Vector_55" />
        <path d={svgPaths.p1d15e4f0} fill="var(--fill-0, #D1D2D1)" id="Vector_56" />
        <path d={svgPaths.p24f29940} fill="var(--fill-0, #1E1E1D)" id="Vector_57" />
        <path d={svgPaths.p11f59380} fill="var(--fill-0, #505050)" id="Vector_58" />
        <path d={svgPaths.p31f16780} fill="var(--fill-0, #EEB55D)" id="Vector_59" />
      </g>
      <defs>
        <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_2_31135" x1="9" x2="9" y1="0" y2="18">
          <stop stopColor="#1E1E1D" />
          <stop offset="1" stopColor="#010101" />
        </linearGradient>
        <clipPath id="clip0_2_31135">
          <rect fill="white" height="18" width="18" />
        </clipPath>
      </defs>
    </BackgroundImage10>
  );
}

function XtvcdogeSvgBackgroundImage() {
  return (
    <BackgroundImage10>
      <g clipPath="url(#clip0_2_31196)" id="XTVCDOGE.svg">
        <path d="M0 0H18V18H0V0Z" fill="var(--fill-0, #C3A634)" id="Vector" />
        <path d={svgPaths.p227e1d40} fill="var(--fill-0, #E1B051)" id="Vector_2" />
        <path d={svgPaths.p57fc200} fill="var(--fill-0, #B87C29)" id="Vector_3" />
        <path d={svgPaths.p34b5ee80} fill="var(--fill-0, #C89539)" id="Vector_4" />
        <path d={svgPaths.p2db39400} fill="var(--fill-0, #85511C)" id="Vector_5" />
        <path d={svgPaths.p19942a80} fill="var(--fill-0, #B87C29)" id="Vector_6" />
        <path d={svgPaths.p7101100} fill="var(--fill-0, #85511C)" id="Vector_7" />
        <path d={svgPaths.p14f4180} fill="var(--fill-0, #B87C29)" id="Vector_8" />
        <path d={svgPaths.p25cbf100} fill="var(--fill-0, #E1B051)" id="Vector_9" />
        <path d={svgPaths.p228c5280} fill="var(--fill-0, #B87C29)" id="Vector_10" />
        <path d={svgPaths.p24198f00} fill="var(--fill-0, #0B0802)" id="Vector_11" />
        <path d={svgPaths.p3458c4f2} fill="var(--fill-0, #EFE2AD)" id="Vector_12" />
        <path d={svgPaths.p24026040} fill="var(--fill-0, #FCF9F5)" id="Vector_13" />
        <path d={svgPaths.pa53e200} fill="var(--fill-0, #FAF2CD)" id="Vector_14" />
        <path d={svgPaths.p39714df0} fill="var(--fill-0, #5B4F40)" id="Vector_15" />
        <path d={svgPaths.p40b9080} fill="var(--fill-0, #FCF9F5)" id="Vector_16" />
        <path d={svgPaths.p688bd00} fill="var(--fill-0, #EEB55D)" id="Vector_17" />
        <path d={svgPaths.p2ac4d480} fill="var(--fill-0, #0B0802)" id="Vector_18" />
        <path d={svgPaths.pb56d300} fill="var(--fill-0, #E1B051)" id="Vector_19" />
        <path d={svgPaths.p2eb3f800} fill="var(--fill-0, #FCF9F5)" id="Vector_20" />
        <path d={svgPaths.p26d2fa80} fill="var(--fill-0, #FAF2CD)" id="Vector_21" />
        <path d={svgPaths.p23246200} fill="var(--fill-0, #5B4F40)" id="Vector_22" />
        <path d={svgPaths.p3537ca00} fill="var(--fill-0, #0B0802)" id="Vector_23" />
        <path d={svgPaths.p37651a00} fill="var(--fill-0, #EFE2AD)" id="Vector_24" />
        <path d={svgPaths.p2f83a600} fill="var(--fill-0, #FCF9F5)" id="Vector_25" />
        <path d={svgPaths.p1a0f4800} fill="var(--fill-0, #C69749)" id="Vector_26" />
        <path d={svgPaths.p1c762b00} fill="var(--fill-0, #5B4F40)" id="Vector_27" />
        <path d={svgPaths.p3d8f5400} fill="var(--fill-0, #E7CF90)" id="Vector_28" />
        <path d={svgPaths.p31e78d00} fill="var(--fill-0, #0B0802)" id="Vector_29" />
        <path d={svgPaths.p2fc29590} fill="var(--fill-0, #5B4F40)" id="Vector_30" />
        <path d={svgPaths.p39f41600} fill="var(--fill-0, #B87C29)" id="Vector_31" />
        <path d={svgPaths.p363e4c80} fill="var(--fill-0, #E1B051)" id="Vector_32" />
        <path d={svgPaths.p13692680} fill="var(--fill-0, #B87C29)" id="Vector_33" />
        <path d={svgPaths.p282c5200} fill="var(--fill-0, #C89539)" id="Vector_34" />
        <path d={svgPaths.pb5e4280} fill="var(--fill-0, #E7CF90)" id="Vector_35" />
      </g>
      <defs>
        <clipPath id="clip0_2_31196">
          <rect fill="white" height="18" width="18" />
        </clipPath>
      </defs>
    </BackgroundImage10>
  );
}
type ContainerBackgroundImage7Props = {
  additionalClassNames?: string;
};

function ContainerBackgroundImage7({ additionalClassNames = "" }: ContainerBackgroundImage7Props) {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0">
      <BackgroundImageAndText text="(+2.28%)" additionalClassNames="text-[#089981] text-[13.5px]" />
    </div>
  );
}
type ContainerBackgroundImage6Props = {
  additionalClassNames?: string;
};

function ContainerBackgroundImage6({ additionalClassNames = "" }: ContainerBackgroundImage6Props) {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0">
      <BackgroundImageAndText text="+1,558.20" additionalClassNames="text-[#089981] text-[14px]" />
    </div>
  );
}

function XtvcbtcSvgBackgroundImage() {
  return (
    <BackgroundImage10>
      <g clipPath="url(#clip0_2_31233)" id="XTVCBTC.svg">
        <path d="M0 0H18V18H0V0Z" fill="var(--fill-0, #F7931A)" id="Vector" />
        <path d={svgPaths.p10380600} fill="var(--fill-0, white)" id="Vector_2" />
      </g>
      <defs>
        <clipPath id="clip0_2_31233">
          <rect fill="white" height="18" width="18" />
        </clipPath>
      </defs>
    </BackgroundImage10>
  );
}
type ContainerBackgroundImage5Props = {
  additionalClassNames?: string;
};

function ContainerBackgroundImage5({ additionalClassNames = "" }: ContainerBackgroundImage5Props) {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0">
      <BackgroundImageAndText text="(+1.90%)" additionalClassNames="text-[#089981] text-[13.5px]" />
    </div>
  );
}
type ContainerBackgroundImage4Props = {
  additionalClassNames?: string;
};

function ContainerBackgroundImage4({ additionalClassNames = "" }: ContainerBackgroundImage4Props) {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0">
      <BackgroundImageAndText text="+0.00" additionalClassNames="text-[#089981] text-[13.7px]" />
    </div>
  );
}
type ContainerBackgroundImage3Props = {
  additionalClassNames?: string;
};

function ContainerBackgroundImage3({ additionalClassNames = "" }: ContainerBackgroundImage3Props) {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0">
      <BackgroundImageAndText text="PEPE" additionalClassNames="text-[#dbdbdb] text-[10.9px]" />
    </div>
  );
}

function XtvcpepeSvgBackgroundImage() {
  return (
    <BackgroundImage10>
      <g clipPath="url(#clip0_2_31245)" id="XTVCPEPE.svg">
        <path d="M0 0H18V18H0V0Z" fill="var(--fill-0, #4F9843)" id="Vector" />
        <path d={svgPaths.p23701100} fill="var(--fill-0, white)" id="Vector_2" />
        <path d={svgPaths.p1321e700} fill="var(--fill-0, #206814)" id="Vector_3" />
        <path d={svgPaths.p187d2100} fill="var(--fill-0, black)" id="Vector_4" />
        <path clipRule="evenodd" d={svgPaths.p8a61200} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector_5" />
        <path d={svgPaths.p2a6b16f0} fill="var(--fill-0, black)" id="Vector_6" />
        <path clipRule="evenodd" d={svgPaths.p210b4600} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector_7" />
        <path d={svgPaths.p10684300} fill="var(--fill-0, black)" id="Vector_8" />
        <path clipRule="evenodd" d={svgPaths.p226fe360} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector_9" />
        <path d={svgPaths.p3673d980} fill="var(--fill-0, black)" id="Vector_10" />
      </g>
      <defs>
        <clipPath id="clip0_2_31245">
          <rect fill="white" height="18" width="18" />
        </clipPath>
      </defs>
    </BackgroundImage10>
  );
}
type ContainerBackgroundImage2Props = {
  additionalClassNames?: string;
};

function ContainerBackgroundImage2({ additionalClassNames = "" }: ContainerBackgroundImage2Props) {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0">
      <BackgroundImageAndText text="(+2.22%)" additionalClassNames="text-[#089981] text-[13.5px]" />
    </div>
  );
}
type ContainerBackgroundImage1Props = {
  additionalClassNames?: string;
};

function ContainerBackgroundImage1({ additionalClassNames = "" }: ContainerBackgroundImage1Props) {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0">
      <BackgroundImageAndText text="+44.35" additionalClassNames="text-[#089981] text-[13.6px]" />
    </div>
  );
}
type BackgroundImageAndTextProps = {
  text: string;
  additionalClassNames?: string;
};

function BackgroundImageAndText({ text, additionalClassNames = "" }: BackgroundImageAndTextProps) {
  return (
    <div style={{ fontVariationSettings: "'wdth' 100" }} className={clsx("flex flex-col font-['Roboto:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 whitespace-nowrap", additionalClassNames)}>
      <p className="leading-[normal]">{text}</p>
    </div>
  );
}
type ContainerBackgroundImageAndText1Props = {
  text: string;
};

function ContainerBackgroundImageAndText1({ text }: ContainerBackgroundImageAndText1Props) {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0">
      <BackgroundImageAndText text={text} additionalClassNames="text-[#dbdbdb] text-[12px]" />
    </div>
  );
}

function XtvcethSvgBackgroundImage() {
  return (
    <BackgroundImage10>
      <g clipPath="url(#clip0_2_31116)" id="XTVCETH.svg">
        <path d="M0 0H18V18H0V0Z" fill="url(#paint0_linear_2_31116)" id="Vector" />
        <path d={svgPaths.p34427a00} fill="var(--fill-0, #E8F1FF)" id="Vector_2" />
        <path d={svgPaths.p2b5cc440} fill="var(--fill-0, #A5B8F0)" id="Vector_3" />
        <path d={svgPaths.p35ab2200} fill="var(--fill-0, #A5B8F0)" id="Vector_4" />
        <path d={svgPaths.p2c89b780} fill="var(--fill-0, #687FCB)" id="Vector_5" />
        <path clipRule="evenodd" d={svgPaths.p3ecc6000} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector_6" />
        <path d={svgPaths.p23c85e80} fill="var(--fill-0, #A8B9EF)" id="Vector_7" />
        <path d={svgPaths.p11d64e00} fill="var(--fill-0, #E8F1FF)" id="Vector_8" />
        <path clipRule="evenodd" d={svgPaths.p2765b500} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector_9" />
      </g>
      <defs>
        <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_2_31116" x1="9" x2="9" y1="0" y2="18">
          <stop stopColor="#465191" />
          <stop offset="0.36" stopColor="#32498F" />
          <stop offset="0.7" stopColor="#555E99" />
          <stop offset="1" stopColor="#4F5795" />
        </linearGradient>
        <clipPath id="clip0_2_31116">
          <rect fill="white" height="18" width="18" />
        </clipPath>
      </defs>
    </BackgroundImage10>
  );
}
type ContainerBackgroundImageProps = {
  text: string;
  text1: string;
};

function ContainerBackgroundImage({ text, text1 }: ContainerBackgroundImageProps) {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[26.4px] relative shrink-0 text-[#d2d7dc] text-[16px] text-center whitespace-nowrap">
        <p className="mb-0">{text}</p>
        <p>{text1}</p>
      </div>
    </div>
  );
}

function SvgBackgroundImage() {
  return (
    <div className="relative shrink-0 size-[16px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SVG">
          <path d={svgPaths.p3669300} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}
type ContainerBackgroundImageAndTextProps = {
  text: string;
};

function ContainerBackgroundImageAndText({ text }: ContainerBackgroundImageAndTextProps) {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0">
      <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
        <p className="leading-[26.4px]">{text}</p>
      </div>
    </div>
  );
}

export default function CapitalmintIoEnglishUsByHtmlToDesignFreeVersion1103202632210Gmt() {
  return (
    <div className="bg-white border border-[rgba(0,0,0,0.1)] border-solid overflow-clip relative rounded-[2px] size-full" data-name="capitalmint.io (English-US) by html.to.design ❤️ FREE version - 11/03/2026, 3:22:10 GMT+6">
      <div className="absolute content-stretch flex flex-col items-start left-[99px] right-[99px] top-[99px]" data-name="1920w light">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(90deg, rgb(0, 0, 0) 0%, rgb(0, 0, 0) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} />
          <div className="absolute inset-0 overflow-hidden">
            <img alt="" className="absolute h-[15.16%] left-0 max-w-none top-[84.84%] w-full" src={img1920WLight} />
          </div>
        </div>
        <div className="h-[8160.44px] min-h-[1200px] relative shrink-0 w-full" data-name="Container">
          <div className="absolute content-stretch flex flex-col items-start left-0 right-[15px] top-0" data-name="Main → Article">
            <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-full" data-name="Background">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-[103.28%] left-0 max-w-none top-[-3.28%] w-full" src={imgBackground} />
              </div>
              <div className="content-stretch flex gap-[50px] items-start pb-[60px] pt-[240px] relative shrink-0 w-[1290px]" data-name="Container">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-[657.2px]" data-name="Container">
                  <div className="content-stretch flex flex-col items-start pb-[20px] relative shrink-0 w-full" data-name="Margin">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
                      <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold justify-center leading-[78px] relative shrink-0 text-[60px] text-white w-full">
                        <p className="mb-0">Crypto-Only Prop Firm</p>
                        <p>for Serious Traders</p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start pb-[30px] relative shrink-0 w-full" data-name="Margin">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
                      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[33px] relative shrink-0 text-[#d2d7dc] text-[20px] w-full">
                        <p className="mb-0">Pass our crypto trading challenge and access firm capital through a</p>
                        <p className="mb-0">transparent, performance-driven funding model built exclusively for</p>
                        <p>digital asset traders.</p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start pb-[70px] relative shrink-0 w-full" data-name="Margin">
                    <div className="content-stretch flex gap-[30px] items-center relative shrink-0 w-full" data-name="Container">
                      <div className="content-stretch flex flex-col items-start max-w-[657.2000122070312px] relative shrink-0" data-name="Container">
                        <div className="bg-[#39a751] content-stretch flex items-start px-[30px] py-[15px] relative rounded-[8px] shrink-0" data-name="Link">
                          <div className="content-stretch flex gap-[13px] h-[27px] items-start justify-center relative shrink-0" data-name="Container">
                            <ContainerBackgroundImageAndText text="Get funded now" />
                            <div className="content-stretch flex items-center relative self-stretch shrink-0" data-name="Container">
                              <SvgBackgroundImage />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start max-w-[657.2000122070312px] relative shrink-0" data-name="Container">
                        <div className="content-stretch flex gap-[13px] h-[27px] items-start justify-center relative shrink-0" data-name="Link">
                          <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Container">
                            <div className="flex flex-col font-['Manrope:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
                              <p className="leading-[26.4px]">Learn more information</p>
                            </div>
                          </div>
                          <div className="content-stretch flex items-center relative self-stretch shrink-0" data-name="Container">
                            <SvgBackgroundImage />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[15px] items-center relative shrink-0 w-full" data-name="Container">
                    <div className="content-stretch flex h-[56px] items-start relative shrink-0 w-[276.02px]" data-name="Container">
                      <div className="max-w-[276.0199890136719px] relative self-stretch shrink-0 w-[240px]" data-name="Container">
                        <div className="absolute aspect-[120/56] left-1/4 right-1/4 top-0" data-name="trust-pilot-logo.png">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgTrustPilotLogoPng} />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[170px]" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
                        <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#d2d7dc] text-[13px] whitespace-nowrap">
                          <p className="leading-[13px]">Trusted by industry experts</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex gap-[20px] h-[569.69px] items-start justify-center relative shrink-0 w-[582.8px]" data-name="Container">
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-h-px min-w-px relative self-stretch" data-name="Container">
                    <div className="backdrop-blur-[1.5px] bg-gradient-to-b from-[rgba(10,43,18,0.42)] h-[480px] min-h-[480px] relative rounded-[12px] shrink-0 to-[#0c0c0c] to-[60%] w-full" data-name="Background+OverlayBlur">
                      <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_0.01px_0_0] rounded-[12px] shadow-[0px_-1px_0px_0px_rgba(82,255,125,0.16),0px_0px_0px_1px_rgba(255,255,255,0.12)]" data-name="Overlay+Shadow" />
                      <BackgroundImage8 additionalClassNames="h-[480px] w-[281.39px]">
                        <img alt="" className="absolute h-[41%] left-0 max-w-none top-[59%] w-full" src={imgImage} />
                      </BackgroundImage8>
                      <div className="absolute content-stretch flex flex-col items-center left-[40px] pb-[0.69px] right-[40.01px] top-[39px]" data-name="Container">
                        <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[18px] text-center text-white whitespace-nowrap">
                          <p className="leading-[29.7px]">Scale up to</p>
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col items-start left-[40px] pb-[10px] right-[40.01px] top-[69.69px]" data-name="Margin">
                        <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
                          <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold justify-center leading-[0] relative shrink-0 text-[50px] text-center text-white whitespace-nowrap">
                            <p className="leading-[50px]">$200K</p>
                          </div>
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col items-center left-[40px] right-[40.01px] top-[128.38px]" data-name="Container">
                        <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold justify-center leading-[29.7px] relative shrink-0 text-[18px] text-center text-white whitespace-nowrap">
                          <p className="mb-0">Trade with funded</p>
                          <p className="mb-0">accounts without</p>
                          <p>risking your own money</p>
                        </div>
                      </div>
                      <div className="absolute inset-[-1px_-0.99px_-1px_-1px]" data-name="Mask Group">
                        <div className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0%_0%] mask-size-[100%_100%] rounded-[12px]" data-name="Border" style={{ maskImage: `url('${imgBorder}')` }} />
                      </div>
                    </div>
                    <div className="backdrop-blur-[1.5px] bg-gradient-to-b from-[rgba(10,43,18,0.42)] relative rounded-[12px] shrink-0 to-[#0c0c0c] to-[60%] w-full" data-name="Background+OverlayBlur">
                      <div className="flex flex-row items-center justify-center size-full">
                        <div className="content-stretch flex items-center justify-center pb-[20px] pt-[19px] px-[20px] relative w-full">
                          <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_0.01px_0_0] rounded-[12px] shadow-[0px_-1px_0px_0px_rgba(82,255,125,0.16),0px_0px_0px_1px_rgba(255,255,255,0.12)]" data-name="Overlay+Shadow" />
                          <div className="content-stretch flex flex-col items-start max-w-[281.3900146484375px] pb-[0.69px] relative shrink-0" data-name="Container">
                            <div className="capitalize flex flex-col font-['Manrope:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[18px] text-white whitespace-nowrap">
                              <p className="leading-[29.7px]">No capital required</p>
                            </div>
                          </div>
                          <div className="absolute inset-[-1px_-0.99px_-1px_-1px]" data-name="Mask Group">
                            <div className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0%_0%] mask-size-[100%_100%] rounded-[12px]" data-name="Border" style={{ maskImage: `url('${imgBorder1}')` }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-h-px min-w-px relative self-stretch" data-name="Container">
                    <div className="h-[400px] min-h-[400px] relative rounded-[12px] shrink-0 w-full" data-name="Background+Overlay">
                      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[12px]">
                        <div className="absolute bg-[rgba(10,43,18,0.42)] inset-0 rounded-[12px]" />
                        <div className="absolute inset-0 overflow-hidden rounded-[12px]">
                          <img alt="" className="absolute h-full left-[-3.02%] max-w-none top-0 w-[106.04%]" src={imgBackgroundOverlay} />
                        </div>
                      </div>
                      <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_0.01px_0_0] rounded-[12px] shadow-[0px_-1px_0px_0px_rgba(82,255,125,0.16),0px_0px_0px_1px_rgba(255,255,255,0.12)]" data-name="Overlay+Shadow" />
                    </div>
                    <div className="backdrop-blur-[1.5px] bg-gradient-to-b flex-[1_0_0] from-[rgba(10,43,18,0.42)] min-h-px min-w-px relative rounded-[12px] to-[#0c0c0c] to-[60%] w-full" data-name="Background+OverlayBlur">
                      <div className="flex flex-col items-center justify-center size-full">
                        <div className="content-stretch flex flex-col gap-[5px] items-center justify-center p-[25px] relative size-full">
                          <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_0.01px_0_0] rounded-[12px] shadow-[0px_-1px_0px_0px_rgba(82,255,125,0.16),0px_0px_0px_1px_rgba(255,255,255,0.12)]" data-name="Overlay+Shadow" />
                          <div className="content-stretch flex flex-col items-start max-w-[281.3900146484375px] relative shrink-0" data-name="Container">
                            <div className="content-stretch flex h-[50px] items-start justify-center min-h-[50px] relative shrink-0" data-name="Container">
                              <div className="content-stretch flex items-center justify-center relative self-stretch shrink-0" data-name="Container">
                                <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#d2d7dc] text-[18px] text-center whitespace-nowrap">
                                  <p className="leading-[18px]">Up to</p>
                                </div>
                              </div>
                              <div className="relative self-stretch shrink-0 w-[109.83px]" data-name="Container">
                                <div className="absolute bottom-0 left-0 top-0 w-[0.01px]" data-name="Rectangle" />
                                <div className="absolute bottom-0 content-stretch flex flex-col items-center left-0 top-0" data-name="Container">
                                  <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold justify-center leading-[0] relative shrink-0 text-[50px] text-center text-white whitespace-nowrap">
                                    <p className="leading-[50px]">90</p>
                                  </div>
                                </div>
                                <div className="absolute bottom-0 content-stretch flex flex-col items-start left-[64.81px] top-0" data-name="Container">
                                  <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold justify-center leading-[0] relative shrink-0 text-[50px] text-white whitespace-nowrap">
                                    <p className="leading-[50px]">%</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-col items-start max-w-[281.3900146484375px] relative shrink-0" data-name="Container">
                            <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[20px] text-white whitespace-nowrap">
                              <p className="leading-[33px]">Gains to Keep</p>
                            </div>
                          </div>
                          <div className="absolute inset-[-1px_-0.99px_-1px_-1px]" data-name="Mask Group">
                            <div className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0%_0%] mask-size-[100%_100%] rounded-[12px]" data-name="Border" style={{ maskImage: `url('${imgBorder2}')` }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-name="Container">
              <div className="flex flex-col items-center justify-center size-full">
                <div className="content-stretch flex flex-col items-center justify-center px-[10px] relative w-full">
                  <div className="content-stretch flex flex-col items-start pb-[110px] pt-[10px] relative shrink-0 w-[1290px]" data-name="Container">
                    <div className="backdrop-blur-[1.5px] bg-black content-stretch flex flex-col items-start py-[81px] relative shrink-0 w-full" data-name="Background+Border+OverlayBlur">
                      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.11)] border-b border-solid border-t inset-0 pointer-events-none" />
                      <div className="absolute bg-[rgba(255,255,255,0)] inset-0 shadow-[0px_-1px_0px_0px_rgba(82,255,125,0.16),0px_0px_0px_1px_rgba(255,255,255,0.12)]" data-name="Overlay+Shadow" />
                      <div className="bg-gradient-to-b from-[rgba(10,43,18,0.42)] relative shrink-0 to-[#0c0c0c] to-[60%] w-full" data-name="Background">
                        <div className="flex flex-col items-center justify-center size-full">
                          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[10px] items-center justify-center p-[20px] relative w-full">
                            <div className="content-stretch flex flex-col items-start max-w-[1290px] pb-[20px] relative shrink-0" data-name="Container">
                              <div className="capitalize flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold justify-center leading-[0] relative shrink-0 text-[35px] text-white whitespace-nowrap">
                                <p className="leading-[35px]">Our Trading Platform</p>
                              </div>
                            </div>
                            <div className="content-stretch flex flex-col gap-[24px] items-start max-w-[1290px] py-[20px] relative shrink-0 w-[1249px]" data-name="Container">
                              <ContainerBackgroundImage text="We operate exclusively in Digital Asset markets, where volatility creates opportunity and speed defines performance. Our infrastructure is purpose-built for crypto, no" text1="legacy instruments, no outdated systems and just a focused environment engineered for modern market conditions." />
                              <ContainerBackgroundImage text="Powered by Arizet’s A-Trader AI-driven technology and advanced charting tools backed by TradingView, our platform combines institutional-grade technical precision with" text1="intelligent market analysis. Traders access real-time data, adaptive insights, and structured risk oversight designed for fast-moving digital asset markets." />
                              <ContainerBackgroundImage text="This is more than a charting interface, it’s a decision-enhancement ecosystem. By combining human expertise with machine intelligence, we deliver the clarity, control, and" text1="speed required to perform at the highest level in crypto." />
                            </div>
                            <div className="content-stretch flex flex-col items-start py-[20px] relative shrink-0 w-full" data-name="Margin">
                              <div className="backdrop-blur-[1.5px] bg-gradient-to-b from-[rgba(10,43,18,0.42)] relative rounded-[12px] shrink-0 to-[#0c0c0c] to-[60%] w-full" data-name="Background+OverlayBlur">
                                <div className="flex flex-row items-center justify-center size-full">
                                  <div className="content-stretch flex items-center justify-center px-[15px] py-[20px] relative w-full">
                                    <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[12px] shadow-[0px_-1px_0px_0px_rgba(82,255,125,0.16),0px_0px_0px_1px_rgba(255,255,255,0.12)]" data-name="Overlay+Shadow" />
                                    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Container">
                                      <div className="content-stretch flex flex-col h-[72px] items-start justify-center overflow-clip relative shrink-0 w-full" data-name="Iframe">
                                        <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative w-full" data-name="Html → Body">
                                          <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center max-w-[1220px] min-h-px min-w-[1220px] relative w-[1220px]" data-name="Container">
                                            <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px overflow-clip relative rounded-[3px] w-full" data-name="Container">
                                              <div className="h-[72px] overflow-clip relative shrink-0 w-full" data-name="Container">
                                                <div className="absolute bottom-0 content-stretch flex items-start left-0 top-0" data-name="Container">
                                                  <div className="content-stretch flex h-[72px] items-start justify-center overflow-clip py-[10px] relative shrink-0 w-[125.28px]" data-name="Link">
                                                    <VerticalBorderBackgroundImage>
                                                      <BackgroundImage12 additionalClassNames="h-full w-[92.28px]">
                                                        <div className="absolute content-stretch flex flex-col items-start left-0 pb-[4px] top-0" data-name="Margin">
                                                          <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
                                                            <div className="content-stretch flex items-center pr-[6px] relative shrink-0" data-name="Container">
                                                              <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[18px]" data-name="XTVCETH.svg">
                                                                <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[18px]" data-name="XTVCETH.svg fill">
                                                                  <XtvcethSvgBackgroundImage />
                                                                </div>
                                                              </div>
                                                            </div>
                                                            <div className="content-stretch flex h-[14px] items-start relative shrink-0" data-name="Container">
                                                              <ContainerBackgroundImageAndText1 text="Ethereum" />
                                                            </div>
                                                          </div>
                                                        </div>
                                                        <div className="absolute content-stretch flex h-[18px] items-start left-[-2px] top-[21px]" data-name="Container">
                                                          <BackgroundImage11 text="2,038.92" />
                                                        </div>
                                                        <div className="absolute h-[16px] left-0 top-[38px] w-[92.28px]" data-name="Margin">
                                                          <div className="absolute content-stretch flex gap-[4.22px] h-[16px] items-start left-[-7px] top-0" data-name="Container">
                                                            <ContainerBackgroundImage1 />
                                                            <ContainerBackgroundImage2 />
                                                          </div>
                                                        </div>
                                                      </BackgroundImage12>
                                                    </VerticalBorderBackgroundImage>
                                                  </div>
                                                  <div className="content-stretch flex h-[72px] items-start justify-center overflow-clip py-[10px] relative shrink-0 w-[169.33px]" data-name="Link">
                                                    <VerticalBorderBackgroundImage>
                                                      <BackgroundImage12 additionalClassNames="h-full w-[87.17px]">
                                                        <div className="absolute content-stretch flex flex-col items-start left-0 pb-[4px] top-0" data-name="Margin">
                                                          <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
                                                            <div className="content-stretch flex items-center pr-[6px] relative shrink-0" data-name="Container">
                                                              <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[18px]" data-name="XTVCPEPE.svg">
                                                                <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[18px]" data-name="XTVCPEPE.svg fill">
                                                                  <XtvcpepeSvgBackgroundImage />
                                                                </div>
                                                              </div>
                                                            </div>
                                                            <div className="content-stretch flex h-[13px] items-start relative shrink-0" data-name="Container">
                                                              <ContainerBackgroundImage3 />
                                                            </div>
                                                          </div>
                                                        </div>
                                                        <div className="absolute content-stretch flex h-[18px] items-start left-[-2px] top-[21px]" data-name="Container">
                                                          <BackgroundImage11 text="0.000003323" />
                                                        </div>
                                                        <div className="absolute h-[16px] left-0 top-[38px] w-[84.94px]" data-name="Margin">
                                                          <div className="absolute content-stretch flex gap-[4.22px] h-[16px] items-start left-[-7px] top-0" data-name="Container">
                                                            <ContainerBackgroundImage4 />
                                                            <ContainerBackgroundImage5 />
                                                          </div>
                                                        </div>
                                                      </BackgroundImage12>
                                                    </VerticalBorderBackgroundImage>
                                                  </div>
                                                  <div className="content-stretch flex h-[72px] items-start justify-center overflow-clip py-[10px] relative shrink-0 w-[137.77px]" data-name="Link">
                                                    <VerticalBorderBackgroundImage>
                                                      <BackgroundImage12 additionalClassNames="h-full w-[112.11px]">
                                                        <div className="absolute content-stretch flex flex-col items-start left-0 pb-[4px] top-0" data-name="Margin">
                                                          <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
                                                            <div className="content-stretch flex items-center pr-[6px] relative shrink-0" data-name="Container">
                                                              <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[18px]" data-name="XTVCBTC.svg">
                                                                <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[18px]" data-name="XTVCBTC.svg fill">
                                                                  <XtvcbtcSvgBackgroundImage />
                                                                </div>
                                                              </div>
                                                            </div>
                                                            <div className="content-stretch flex h-[14px] items-start relative shrink-0" data-name="Container">
                                                              <ContainerBackgroundImageAndText1 text="Bitcoin" />
                                                            </div>
                                                          </div>
                                                        </div>
                                                        <div className="absolute content-stretch flex h-[18px] items-start left-[-2px] top-[21px]" data-name="Container">
                                                          <BackgroundImage11 text="70,005.1" />
                                                        </div>
                                                        <div className="absolute h-[16px] left-0 top-[38px] w-[112.11px]" data-name="Margin">
                                                          <div className="absolute content-stretch flex gap-[4.22px] h-[16px] items-start left-[-7px] top-0" data-name="Container">
                                                            <ContainerBackgroundImage6 />
                                                            <ContainerBackgroundImage7 />
                                                          </div>
                                                        </div>
                                                      </BackgroundImage12>
                                                    </VerticalBorderBackgroundImage>
                                                  </div>
                                                  <div className="content-stretch flex h-[72px] items-start justify-center overflow-clip py-[10px] relative shrink-0 w-[154.64px]" data-name="Link">
                                                    <VerticalBorderBackgroundImage>
                                                      <BackgroundImage12 additionalClassNames="h-full w-[121.64px]">
                                                        <div className="absolute content-stretch flex flex-col items-start left-0 pb-[4px] top-0" data-name="Margin">
                                                          <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
                                                            <div className="content-stretch flex items-center pr-[6px] relative shrink-0" data-name="Container">
                                                              <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[18px]" data-name="XTVCDOGE.svg">
                                                                <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[18px]" data-name="XTVCDOGE.svg fill">
                                                                  <XtvcdogeSvgBackgroundImage />
                                                                </div>
                                                              </div>
                                                            </div>
                                                            <div className="content-stretch flex h-[14px] items-start relative shrink-0" data-name="Container">
                                                              <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
                                                                <BackgroundImageAndText text="DOGE" additionalClassNames="text-[#dbdbdb] text-[11.6px]" />
                                                              </div>
                                                            </div>
                                                          </div>
                                                        </div>
                                                        <div className="absolute content-stretch flex h-[18px] items-start left-[-2px] top-[21px]" data-name="Container">
                                                          <BackgroundImage11 text="0.0950199" />
                                                        </div>
                                                        <div className="absolute h-[16px] left-0 top-[38px] w-[121.64px]" data-name="Margin">
                                                          <div className="absolute content-stretch flex gap-[4.21px] h-[16px] items-start left-[-7px] top-0" data-name="Container">
                                                            <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
                                                              <BackgroundImageAndText text="+0.0045399" additionalClassNames="text-[#089981] text-[13.3px]" />
                                                            </div>
                                                            <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
                                                              <BackgroundImageAndText text="(+5.02%)" additionalClassNames="text-[#089981] text-[13.5px]" />
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </BackgroundImage12>
                                                    </VerticalBorderBackgroundImage>
                                                  </div>
                                                  <div className="content-stretch flex h-[72px] items-start justify-center overflow-clip py-[10px] relative shrink-0 w-[125.28px]" data-name="Link">
                                                    <VerticalBorderBackgroundImage>
                                                      <BackgroundImage12 additionalClassNames="h-full w-[92.28px]">
                                                        <div className="absolute content-stretch flex flex-col items-start left-0 pb-[4px] top-0" data-name="Margin">
                                                          <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
                                                            <div className="content-stretch flex items-center pr-[6px] relative shrink-0" data-name="Container">
                                                              <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[18px]" data-name="XTVCTRUMPOF.svg">
                                                                <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[18px]" data-name="XTVCTRUMPOF.svg fill">
                                                                  <XtvctrumpofSvgBackgroundImage />
                                                                </div>
                                                              </div>
                                                            </div>
                                                            <div className="content-stretch flex h-[13px] items-start relative shrink-0" data-name="Container">
                                                              <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
                                                                <BackgroundImageAndText text="TRUMP" additionalClassNames="text-[#dbdbdb] text-[10.9px]" />
                                                              </div>
                                                            </div>
                                                          </div>
                                                        </div>
                                                        <div className="absolute content-stretch flex h-[18px] items-start left-[-2px] top-[21px]" data-name="Container">
                                                          <BackgroundImage11 text="2.913" />
                                                        </div>
                                                        <div className="absolute h-[16px] left-0 top-[38px] w-[92.28px]" data-name="Margin">
                                                          <div className="absolute content-stretch flex gap-[4.21px] h-[16px] items-start left-[-7px] top-0" data-name="Container">
                                                            <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
                                                              <BackgroundImageAndText text="+0.036" additionalClassNames="text-[#089981] text-[13.6px]" />
                                                            </div>
                                                            <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
                                                              <BackgroundImageAndText text="(+1.25%)" additionalClassNames="text-[#089981] text-[13.5px]" />
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </BackgroundImage12>
                                                    </VerticalBorderBackgroundImage>
                                                  </div>
                                                  <div className="content-stretch flex h-[72px] items-start justify-center overflow-clip py-[10px] relative shrink-0 w-[117.94px]" data-name="Link">
                                                    <VerticalBorderBackgroundImage>
                                                      <BackgroundImage12 additionalClassNames="h-full w-[84.94px]">
                                                        <div className="absolute content-stretch flex flex-col items-start left-0 pb-[4px] top-0" data-name="Margin">
                                                          <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
                                                            <div className="content-stretch flex items-center pr-[6px] relative shrink-0" data-name="Container">
                                                              <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[18px]" data-name="XTVCSOL.svg">
                                                                <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[18px]" data-name="XTVCSOL.svg fill">
                                                                  <XtvcsolSvgBackgroundImage />
                                                                </div>
                                                              </div>
                                                            </div>
                                                            <div className="content-stretch flex h-[13px] items-start relative shrink-0" data-name="Container">
                                                              <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
                                                                <BackgroundImageAndText text="SOL" additionalClassNames="text-[#dbdbdb] text-[10.9px]" />
                                                              </div>
                                                            </div>
                                                          </div>
                                                        </div>
                                                        <div className="absolute content-stretch flex h-[18px] items-start left-[-2px] top-[21px]" data-name="Container">
                                                          <BackgroundImage11 text="86.03" />
                                                        </div>
                                                        <div className="absolute h-[16px] left-0 top-[38px] w-[84.94px]" data-name="Margin">
                                                          <div className="absolute content-stretch flex gap-[4.21px] h-[16px] items-start left-[-7px] top-0" data-name="Container">
                                                            <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
                                                              <BackgroundImageAndText text="+1.03" additionalClassNames="text-[#089981] text-[13.7px]" />
                                                            </div>
                                                            <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
                                                              <BackgroundImageAndText text="(+1.21%)" additionalClassNames="text-[#089981] text-[13.5px]" />
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </BackgroundImage12>
                                                    </VerticalBorderBackgroundImage>
                                                  </div>
                                                </div>
                                                <div className="absolute bottom-0 content-stretch flex items-start left-[830.23px] top-0" data-name="Container">
                                                  <div className="content-stretch flex h-[72px] items-start justify-center overflow-clip py-[10px] relative shrink-0 w-[125.28px]" data-name="Link">
                                                    <VerticalBorderBackgroundImage>
                                                      <BackgroundImage12 additionalClassNames="h-full w-[92.28px]">
                                                        <div className="absolute content-stretch flex flex-col items-start left-0 pb-[4px] top-0" data-name="Margin">
                                                          <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
                                                            <div className="content-stretch flex items-center pr-[6px] relative shrink-0" data-name="Container">
                                                              <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[18px]" data-name="XTVCETH.svg">
                                                                <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[18px]" data-name="XTVCETH.svg fill">
                                                                  <XtvcethSvgBackgroundImage />
                                                                </div>
                                                              </div>
                                                            </div>
                                                            <div className="content-stretch flex h-[14px] items-start relative shrink-0" data-name="Container">
                                                              <ContainerBackgroundImageAndText1 text="Ethereum" />
                                                            </div>
                                                          </div>
                                                        </div>
                                                        <div className="absolute content-stretch flex h-[18px] items-start left-[-2px] top-[21px]" data-name="Container">
                                                          <BackgroundImage11 text="2,038.92" />
                                                        </div>
                                                        <div className="absolute h-[16px] left-0 top-[38px] w-[92.28px]" data-name="Margin">
                                                          <div className="absolute content-stretch flex gap-[4.22px] h-[16px] items-start left-[-7px] top-0" data-name="Container">
                                                            <ContainerBackgroundImage1 />
                                                            <ContainerBackgroundImage2 />
                                                          </div>
                                                        </div>
                                                      </BackgroundImage12>
                                                    </VerticalBorderBackgroundImage>
                                                  </div>
                                                  <div className="content-stretch flex h-[72px] items-start justify-center overflow-clip py-[10px] relative shrink-0 w-[169.33px]" data-name="Link">
                                                    <VerticalBorderBackgroundImage>
                                                      <BackgroundImage12 additionalClassNames="h-full w-[87.17px]">
                                                        <div className="absolute content-stretch flex flex-col items-start left-0 pb-[4px] top-0" data-name="Margin">
                                                          <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
                                                            <div className="content-stretch flex items-center pr-[6px] relative shrink-0" data-name="Container">
                                                              <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[18px]" data-name="XTVCPEPE.svg">
                                                                <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[18px]" data-name="XTVCPEPE.svg fill">
                                                                  <XtvcpepeSvgBackgroundImage />
                                                                </div>
                                                              </div>
                                                            </div>
                                                            <div className="content-stretch flex h-[13px] items-start relative shrink-0" data-name="Container">
                                                              <ContainerBackgroundImage3 />
                                                            </div>
                                                          </div>
                                                        </div>
                                                        <div className="absolute content-stretch flex h-[18px] items-start left-[-2px] top-[21px]" data-name="Container">
                                                          <BackgroundImage11 text="0.000003323" />
                                                        </div>
                                                        <div className="absolute h-[16px] left-0 top-[38px] w-[84.94px]" data-name="Margin">
                                                          <div className="absolute content-stretch flex gap-[4.21px] h-[16px] items-start left-[-7px] top-0" data-name="Container">
                                                            <ContainerBackgroundImage4 />
                                                            <ContainerBackgroundImage5 />
                                                          </div>
                                                        </div>
                                                      </BackgroundImage12>
                                                    </VerticalBorderBackgroundImage>
                                                  </div>
                                                  <div className="content-stretch flex h-[72px] items-start justify-center overflow-clip py-[10px] relative shrink-0 w-[137.77px]" data-name="Link">
                                                    <VerticalBorderBackgroundImage>
                                                      <BackgroundImage12 additionalClassNames="h-full w-[112.11px]">
                                                        <div className="absolute content-stretch flex flex-col items-start left-0 pb-[4px] top-0" data-name="Margin">
                                                          <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
                                                            <div className="content-stretch flex items-center pr-[6px] relative shrink-0" data-name="Container">
                                                              <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[18px]" data-name="XTVCBTC.svg">
                                                                <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[18px]" data-name="XTVCBTC.svg fill">
                                                                  <XtvcbtcSvgBackgroundImage />
                                                                </div>
                                                              </div>
                                                            </div>
                                                            <div className="content-stretch flex h-[14px] items-start relative shrink-0" data-name="Container">
                                                              <ContainerBackgroundImageAndText1 text="Bitcoin" />
                                                            </div>
                                                          </div>
                                                        </div>
                                                        <div className="absolute content-stretch flex h-[18px] items-start left-[-2px] top-[21px]" data-name="Container">
                                                          <BackgroundImage11 text="70,005.1" />
                                                        </div>
                                                        <div className="absolute h-[16px] left-0 top-[38px] w-[112.11px]" data-name="Margin">
                                                          <div className="absolute content-stretch flex gap-[4.22px] h-[16px] items-start left-[-7px] top-0" data-name="Container">
                                                            <ContainerBackgroundImage6 />
                                                            <ContainerBackgroundImage7 />
                                                          </div>
                                                        </div>
                                                      </BackgroundImage12>
                                                    </VerticalBorderBackgroundImage>
                                                  </div>
                                                  <div className="content-stretch flex h-[72px] items-start justify-center overflow-clip py-[10px] relative shrink-0 w-[154.64px]" data-name="Link">
                                                    <VerticalBorderBackgroundImage>
                                                      <BackgroundImage12 additionalClassNames="h-full w-[121.64px]">
                                                        <div className="absolute content-stretch flex flex-col items-start left-0 pb-[4px] top-0" data-name="Margin">
                                                          <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
                                                            <div className="content-stretch flex items-center pr-[6px] relative shrink-0" data-name="Container">
                                                              <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[18px]" data-name="XTVCDOGE.svg">
                                                                <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[18px]" data-name="XTVCDOGE.svg fill">
                                                                  <XtvcdogeSvgBackgroundImage />
                                                                </div>
                                                              </div>
                                                            </div>
                                                            <div className="content-stretch flex h-[14px] items-start relative shrink-0" data-name="Container">
                                                              <div className="self-stretch shrink-0 w-[30px]" data-name="Rectangle" />
                                                            </div>
                                                          </div>
                                                        </div>
                                                        <div className="absolute content-stretch flex h-[18px] items-start left-[-2px] top-[21px]" data-name="Container">
                                                          <div className="rounded-[3px] self-stretch shrink-0 w-[74.77px]" data-name="Rectangle" />
                                                        </div>
                                                        <div className="absolute h-[16px] left-0 top-[38px] w-[121.64px]" data-name="Margin">
                                                          <div className="absolute content-stretch flex gap-[4.22px] h-[16px] items-start left-[-7px] top-0" data-name="Container">
                                                            <div className="self-stretch shrink-0 w-[71.22px]" data-name="Rectangle" />
                                                            <div className="self-stretch shrink-0 w-[53.2px]" data-name="Rectangle" />
                                                          </div>
                                                        </div>
                                                      </BackgroundImage12>
                                                    </VerticalBorderBackgroundImage>
                                                  </div>
                                                  <div className="content-stretch flex h-[72px] items-start justify-center overflow-clip py-[10px] relative shrink-0 w-[125.28px]" data-name="Link">
                                                    <VerticalBorderBackgroundImage>
                                                      <BackgroundImage12 additionalClassNames="h-full w-[92.28px]">
                                                        <div className="absolute content-stretch flex flex-col items-start left-0 pb-[4px] top-0" data-name="Margin">
                                                          <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
                                                            <div className="content-stretch flex items-center pr-[6px] relative shrink-0" data-name="Container">
                                                              <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[18px]" data-name="XTVCTRUMPOF.svg">
                                                                <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[18px]" data-name="XTVCTRUMPOF.svg fill">
                                                                  <XtvctrumpofSvgBackgroundImage />
                                                                </div>
                                                              </div>
                                                            </div>
                                                            <div className="content-stretch flex h-[14px] items-start relative shrink-0" data-name="Container">
                                                              <div className="self-stretch shrink-0 w-[36.94px]" data-name="Rectangle" />
                                                            </div>
                                                          </div>
                                                        </div>
                                                        <div className="absolute content-stretch flex h-[18px] items-start left-[-2px] top-[21px]" data-name="Container">
                                                          <div className="rounded-[3px] self-stretch shrink-0 w-[41.95px]" data-name="Rectangle" />
                                                        </div>
                                                        <div className="absolute h-[16px] left-0 top-[38px] w-[92.28px]" data-name="Margin">
                                                          <ContainerBackgroundImage8 />
                                                        </div>
                                                      </BackgroundImage12>
                                                    </VerticalBorderBackgroundImage>
                                                  </div>
                                                  <div className="content-stretch flex h-[72px] items-start justify-center overflow-clip py-[10px] relative shrink-0 w-[117.94px]" data-name="Link">
                                                    <VerticalBorderBackgroundImage>
                                                      <BackgroundImage12 additionalClassNames="h-full w-[84.94px]">
                                                        <div className="absolute content-stretch flex flex-col items-start left-0 pb-[4px] top-0" data-name="Margin">
                                                          <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
                                                            <div className="content-stretch flex items-center pr-[6px] relative shrink-0" data-name="Container">
                                                              <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[18px]" data-name="XTVCSOL.svg">
                                                                <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[18px]" data-name="XTVCSOL.svg fill">
                                                                  <XtvcsolSvgBackgroundImage />
                                                                </div>
                                                              </div>
                                                            </div>
                                                            <div className="content-stretch flex h-[14px] items-start relative shrink-0" data-name="Container">
                                                              <div className="self-stretch shrink-0 w-[19.94px]" data-name="Rectangle" />
                                                            </div>
                                                          </div>
                                                        </div>
                                                        <div className="absolute content-stretch flex h-[18px] items-start left-[-2px] top-[21px]" data-name="Container">
                                                          <div className="rounded-[3px] self-stretch shrink-0 w-[41.95px]" data-name="Rectangle" />
                                                        </div>
                                                        <div className="absolute h-[16px] left-0 top-[38px] w-[84.94px]" data-name="Margin">
                                                          <ContainerBackgroundImage9 additionalClassNames="gap-[4.22px]" />
                                                        </div>
                                                      </BackgroundImage12>
                                                    </VerticalBorderBackgroundImage>
                                                  </div>
                                                  <div className="content-stretch flex h-[72px] items-start justify-center overflow-clip py-[10px] relative shrink-0 w-[125.28px]" data-name="Link">
                                                    <VerticalBorderBackgroundImage>
                                                      <BackgroundImage12 additionalClassNames="h-full w-[92.28px]">
                                                        <div className="absolute content-stretch flex flex-col items-start left-0 pb-[4px] top-0" data-name="Margin">
                                                          <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
                                                            <div className="content-stretch flex items-center pr-[6px] relative shrink-0" data-name="Container">
                                                              <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[18px]" data-name="XTVCETH.svg">
                                                                <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[18px]" data-name="XTVCETH.svg fill">
                                                                  <XtvcethSvgBackgroundImage />
                                                                </div>
                                                              </div>
                                                            </div>
                                                            <div className="content-stretch flex h-[14px] items-start relative shrink-0" data-name="Container">
                                                              <div className="self-stretch shrink-0 w-[52.02px]" data-name="Rectangle" />
                                                            </div>
                                                          </div>
                                                        </div>
                                                        <div className="absolute content-stretch flex h-[18px] items-start left-[-2px] top-[21px]" data-name="Container">
                                                          <div className="rounded-[3px] self-stretch shrink-0 w-[63.5px]" data-name="Rectangle" />
                                                        </div>
                                                        <div className="absolute h-[16px] left-0 top-[38px] w-[92.28px]" data-name="Margin">
                                                          <ContainerBackgroundImage8 />
                                                        </div>
                                                      </BackgroundImage12>
                                                    </VerticalBorderBackgroundImage>
                                                  </div>
                                                  <div className="content-stretch flex h-[72px] items-start justify-center overflow-clip py-[10px] relative shrink-0 w-[169.33px]" data-name="Link">
                                                    <VerticalBorderBackgroundImage>
                                                      <BackgroundImage12 additionalClassNames="h-full w-[87.17px]">
                                                        <div className="absolute content-stretch flex flex-col items-start left-0 pb-[4px] top-0" data-name="Margin">
                                                          <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
                                                            <div className="content-stretch flex items-center pr-[6px] relative shrink-0" data-name="Container">
                                                              <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[18px]" data-name="XTVCPEPE.svg">
                                                                <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[18px]" data-name="XTVCPEPE.svg fill">
                                                                  <XtvcpepeSvgBackgroundImage />
                                                                </div>
                                                              </div>
                                                            </div>
                                                            <div className="content-stretch flex h-[14px] items-start relative shrink-0" data-name="Container">
                                                              <div className="self-stretch shrink-0 w-[26.25px]" data-name="Rectangle" />
                                                            </div>
                                                          </div>
                                                        </div>
                                                        <div className="absolute content-stretch flex h-[18px] items-start left-[-2px] top-[21px]" data-name="Container">
                                                          <div className="rounded-[3px] self-stretch shrink-0 w-[91.17px]" data-name="Rectangle" />
                                                        </div>
                                                        <div className="absolute h-[16px] left-0 top-[38px] w-[84.94px]" data-name="Margin">
                                                          <ContainerBackgroundImage9 additionalClassNames="gap-[4.21px]" />
                                                        </div>
                                                      </BackgroundImage12>
                                                    </VerticalBorderBackgroundImage>
                                                  </div>
                                                  <div className="content-stretch flex h-[72px] items-start justify-center overflow-clip py-[10px] relative shrink-0 w-[137.77px]" data-name="Link">
                                                    <VerticalBorderBackgroundImage>
                                                      <BackgroundImage12 additionalClassNames="h-full w-[112.11px]">
                                                        <div className="absolute content-stretch flex flex-col items-start left-0 pb-[4px] top-0" data-name="Margin">
                                                          <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
                                                            <div className="content-stretch flex items-center pr-[6px] relative shrink-0" data-name="Container">
                                                              <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[9px] shrink-0 size-[18px]" data-name="XTVCBTC.svg">
                                                                <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[18px]" data-name="XTVCBTC.svg fill">
                                                                  <XtvcbtcSvgBackgroundImage />
                                                                </div>
                                                              </div>
                                                            </div>
                                                            <div className="content-stretch flex h-[14px] items-start relative shrink-0" data-name="Container">
                                                              <div className="self-stretch shrink-0 w-[37.34px]" data-name="Rectangle" />
                                                            </div>
                                                          </div>
                                                        </div>
                                                        <div className="absolute content-stretch flex h-[18px] items-start left-[-2px] top-[21px]" data-name="Container">
                                                          <div className="rounded-[3px] self-stretch shrink-0 w-[63.5px]" data-name="Rectangle" />
                                                        </div>
                                                        <div className="absolute h-[16px] left-0 top-[38px] w-[112.11px]" data-name="Margin">
                                                          <div className="absolute content-stretch flex gap-[4.21px] h-[16px] items-start left-[-7px] top-0" data-name="Container">
                                                            <div className="self-stretch shrink-0 w-[61.69px]" data-name="Rectangle" />
                                                            <div className="self-stretch shrink-0 w-[53.2px]" data-name="Rectangle" />
                                                          </div>
                                                        </div>
                                                      </BackgroundImage12>
                                                    </VerticalBorderBackgroundImage>
                                                  </div>
                                                </div>
                                              </div>
                                              <div className="absolute bg-[#3d3d3d] h-[24px] max-w-[28px] overflow-clip right-[8px] rounded-[12px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.4)] top-[8px] w-[28px]" data-name="Background+Shadow">
                                                <div className="absolute bottom-0 content-stretch flex flex-col items-start left-[6px] pr-[5px] py-[7px] top-0" data-name="Container">
                                                  <div className="h-[10px] relative shrink-0 w-[17px]" data-name="SVG">
                                                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 10">
                                                      <g clipPath="url(#clip0_2_31127)" id="SVG">
                                                        <path clipRule="evenodd" d={svgPaths.p629e580} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector" />
                                                      </g>
                                                      <defs>
                                                        <clipPath id="clip0_2_31127">
                                                          <rect fill="white" height="10" width="17" />
                                                        </clipPath>
                                                      </defs>
                                                    </svg>
                                                  </div>
                                                </div>
                                                <div className="absolute bottom-0 left-[28px] top-0 w-[71px]" data-name="Container" />
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="content-stretch flex flex-col items-start pt-[20px] relative shrink-0 w-full" data-name="Margin">
                              <div className="backdrop-blur-[1.5px] bg-[#161d15] relative rounded-[12px] shrink-0 w-full" data-name="Background+OverlayBlur">
                                <div className="content-stretch flex flex-col gap-[10px] items-start p-[30px] relative w-full">
                                  <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[12px] shadow-[0px_-1px_0px_0px_rgba(82,255,125,0.16),0px_0px_0px_1px_rgba(255,255,255,0.12)]" data-name="Overlay+Shadow" />
                                  <div className="bg-[rgba(57,167,81,0.29)] content-stretch flex gap-[10px] items-center justify-center px-px py-[4px] relative rounded-[55px] shrink-0 w-[178.5px]" data-name="Overlay+Border">
                                    <div aria-hidden="true" className="absolute border border-[rgba(97,206,112,0.41)] border-solid inset-0 pointer-events-none rounded-[55px]" />
                                    <BackgroundImage6 additionalClassNames="max-w-[178.5px]">
                                      <div className="content-stretch flex flex-col items-center pb-[7.39px] pt-[2px] relative shrink-0" data-name="Container">
                                        <div className="content-stretch flex items-start relative shrink-0" data-name="Container">
                                          <div className="relative shrink-0 size-[17px]" data-name="SVG">
                                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 17">
                                              <g clipPath="url(#clip0_2_31113)" id="SVG">
                                                <path d={svgPaths.p10ce6300} fill="var(--fill-0, #61CE70)" id="Vector" />
                                              </g>
                                              <defs>
                                                <clipPath id="clip0_2_31113">
                                                  <rect fill="white" height="17" width="17" />
                                                </clipPath>
                                              </defs>
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    </BackgroundImage6>
                                    <BackgroundImage6 additionalClassNames="max-w-[178.5px]">
                                      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#61ce70] text-[12px] uppercase whitespace-nowrap">
                                        <p className="leading-[12px]">Live demo access</p>
                                      </div>
                                    </BackgroundImage6>
                                  </div>
                                  <div className="relative shrink-0 w-full" data-name="Container">
                                    <div className="flex flex-row items-end size-full">
                                      <div className="content-stretch flex gap-[93.35px] items-end pt-[35px] px-[35px] relative w-full">
                                        <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-[279.98px]" data-name="Container">
                                          <ContainerBackgroundImageAndText2 text="Username" />
                                        </div>
                                        <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-[279.98px]" data-name="Container">
                                          <ContainerBackgroundImageAndText2 text="Password" />
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="h-[75px] relative shrink-0 w-full" data-name="Margin">
                                    <div className="absolute content-stretch flex gap-[93.4px] h-[80px] items-start left-0 pb-[35px] px-[35px] right-0 top-[-5px]" data-name="Container">
                                      <BackgroundBorderBackgroundImage text="demo@capitalmint.io" />
                                      <BackgroundBorderBackgroundImage text="Freedemo" />
                                      <div className="relative self-stretch shrink-0 w-[280px]" data-name="Container">
                                        <div className="flex flex-row items-center size-full">
                                          <div className="content-stretch flex items-center py-[3px] relative size-full">
                                            <div className="content-stretch flex flex-col items-start max-w-[280px] relative shrink-0" data-name="Container">
                                              <div className="bg-[#2f9946] content-stretch flex items-start px-[24px] py-[12px] relative rounded-[5px] shrink-0" data-name="Link">
                                                <div className="content-stretch flex gap-[5px] h-[15px] items-start justify-center relative shrink-0" data-name="Container">
                                                  <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Container">
                                                    <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[15px] text-center text-white whitespace-nowrap">
                                                      <p className="leading-[15px]">Login Here</p>
                                                    </div>
                                                  </div>
                                                  <div className="content-stretch flex items-center relative self-stretch shrink-0" data-name="Container">
                                                    <div className="relative shrink-0 size-[15px]" data-name="SVG">
                                                      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
                                                        <g id="SVG">
                                                          <path d={svgPaths.p8146ef0} fill="var(--fill-0, white)" id="Vector" />
                                                        </g>
                                                      </svg>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-name="Container">
              <div className="flex flex-col items-center justify-center size-full">
                <div className="content-stretch flex flex-col items-center justify-center px-[35px] relative w-full">
                  <div className="content-stretch flex flex-col gap-[19.99px] items-start py-[35px] relative shrink-0 w-[1290px]" data-name="Container">
                    <div className="h-[201.02px] relative shrink-0 w-full" data-name="Container">
                      <div className="-translate-x-1/2 absolute content-stretch flex flex-col items-start left-[calc(50%+0.42px)] max-w-[1290px] top-[10px]" data-name="Container">
                        <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold justify-center leading-[0] relative shrink-0 text-[35px] text-white whitespace-nowrap">
                          <p className="leading-[35px]">Select your challenge</p>
                        </div>
                      </div>
                      <div className="-translate-x-1/2 absolute content-stretch flex flex-col items-start left-[calc(50%+0.56px)] max-w-[1290px] top-[64px]" data-name="Container">
                        <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
                          <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#d2d7dc] text-[17.6px] text-center whitespace-nowrap">
                            <p className="leading-[29px]">Select a program tailored to your risk tolerance and trade frequency, then upgrade effortlessly when you’re ready to scale.</p>
                          </div>
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col items-start left-[531px] max-w-[1290px] pt-[20px] top-[114.01px] w-[228px]" data-name="Margin">
                        <div className="content-stretch flex flex-col items-start max-w-[1290px] relative shrink-0 w-[228px]" data-name="Container">
                          <div className="bg-[#00ad18] content-stretch flex items-start justify-center px-px py-[21px] relative rounded-[12px] shrink-0 w-full" data-name="Button">
                            <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[12px]" />
                            <div className="flex-[1_0_0] h-[15px] min-h-px min-w-px relative" data-name="Container">
                              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-center relative size-full">
                                <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Container">
                                  <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[15px] text-center text-white whitespace-nowrap">
                                    <p className="leading-[15px]">A-Trader</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[15px] relative shrink-0 w-full" data-name="Container">
                      <div className="content-stretch flex flex-col gap-[55.01px] items-start relative shrink-0 w-full" data-name="Tabs. Open items with Enter or Space, close with Escape and navigate using the Arrow keys.">
                        <div className="content-start flex flex-wrap gap-[0px_45px] items-start justify-center relative shrink-0 w-full" data-name="Tablist">
                          <div className="bg-[#00ad18] content-stretch flex items-center justify-center pb-[15.89px] pt-[15.5px] px-[35px] relative rounded-[12px] shrink-0" data-name="Tab">
                            <div className="capitalize flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
                              <p className="leading-[26.4px]">One - Phase Challenge</p>
                            </div>
                          </div>
                          <TabBackgroundImageAndText text="Two - Step challenge" />
                          <TabBackgroundImageAndText text="Three - Step Challenge" />
                        </div>
                        <div className="content-stretch flex h-[1250.47px] items-start justify-center relative shrink-0 w-full" data-name="Container">
                          <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[12px] self-stretch" data-name="Tabpanel">
                            <div className="flex flex-col items-center justify-center size-full">
                              <div className="content-stretch flex flex-col items-center justify-center px-[10px] relative size-full">
                                <div className="flex-[1_0_0] min-h-px min-w-px relative w-[1270px]" data-name="Container">
                                  <div className="flex flex-col items-center size-full">
                                    <div className="content-stretch flex flex-col items-center py-[10px] relative size-full">
                                      <div className="backdrop-blur-[1.5px] relative shrink-0 w-full" data-name="OverlayBlur">
                                        <div className="flex flex-col items-center justify-center size-full">
                                          <div className="content-stretch flex flex-col items-center justify-center px-[50px] relative w-full">
                                            <div className="absolute bg-[rgba(255,255,255,0)] inset-0 shadow-[0px_-1px_0px_0px_rgba(82,255,125,0.16),0px_0px_0px_1px_rgba(255,255,255,0.12)]" data-name="Overlay+Shadow" />
                                            <div className="content-stretch flex flex-col gap-[20px] items-start py-[25px] relative shrink-0 w-[1170px]" data-name="Container">
                                              <HorizontalBorderBackgroundImage>
                                                <BackgroundImage13 additionalClassNames="w-[231px]">
                                                  <ContainerBackgroundImageAndText3 text="Metric" />
                                                </BackgroundImage13>
                                                <BackgroundImage9>
                                                  <ContainerBackgroundImageAndText4 text="$5,000" />
                                                </BackgroundImage9>
                                                <BackgroundImage9>
                                                  <ContainerBackgroundImageAndText4 text="$10,000" />
                                                </BackgroundImage9>
                                                <BackgroundImage9>
                                                  <ContainerBackgroundImageAndText4 text="$25,000" />
                                                </BackgroundImage9>
                                                <BackgroundImage9>
                                                  <ContainerBackgroundImageAndText4 text="$50,000" />
                                                </BackgroundImage9>
                                                <BackgroundImage9>
                                                  <ContainerBackgroundImageAndText4 text="$100,000" />
                                                </BackgroundImage9>
                                                <BackgroundImage9>
                                                  <ContainerBackgroundImageAndText4 text="Funded" />
                                                </BackgroundImage9>
                                              </HorizontalBorderBackgroundImage>
                                              <HorizontalBorderBackgroundImage>
                                                <BackgroundImage13 additionalClassNames="w-[231px]">
                                                  <ContainerBackgroundImageAndText3 text="Profit target" />
                                                </BackgroundImage13>
                                                <ContainerBackgroundImage10 />
                                                <ContainerBackgroundImage10 />
                                                <ContainerBackgroundImage10 />
                                                <ContainerBackgroundImage10 />
                                                <ContainerBackgroundImage10 />
                                                <ContainerBackgroundImage11 />
                                              </HorizontalBorderBackgroundImage>
                                              <HorizontalBorderBackgroundImage>
                                                <BackgroundImage13 additionalClassNames="w-[231px]">
                                                  <ContainerBackgroundImageAndText3 text="Time limits" />
                                                </BackgroundImage13>
                                                <ContainerBackgroundImage11 />
                                                <ContainerBackgroundImage11 />
                                                <ContainerBackgroundImage11 />
                                                <ContainerBackgroundImage11 />
                                                <ContainerBackgroundImage11 />
                                                <ContainerBackgroundImage11 />
                                              </HorizontalBorderBackgroundImage>
                                              <HorizontalBorderBackgroundImage>
                                                <BackgroundImage13 additionalClassNames="w-[231px]">
                                                  <ContainerBackgroundImageAndText3 text="Maximum Daily Loss" />
                                                </BackgroundImage13>
                                                <ContainerBackgroundImage12 />
                                                <ContainerBackgroundImage12 />
                                                <ContainerBackgroundImage12 />
                                                <ContainerBackgroundImage12 />
                                                <ContainerBackgroundImage12 />
                                                <ContainerBackgroundImage12 />
                                              </HorizontalBorderBackgroundImage>
                                              <HorizontalBorderBackgroundImage>
                                                <BackgroundImage13 additionalClassNames="w-[231px]">
                                                  <ContainerBackgroundImageAndText3 text="Maximum Loss" />
                                                </BackgroundImage13>
                                                <ContainerBackgroundImage13 />
                                                <ContainerBackgroundImage13 />
                                                <ContainerBackgroundImage13 />
                                                <ContainerBackgroundImage13 />
                                                <ContainerBackgroundImage13 />
                                                <ContainerBackgroundImage13 />
                                              </HorizontalBorderBackgroundImage>
                                              <HorizontalBorderBackgroundImage>
                                                <BackgroundImage13 additionalClassNames="w-[231px]">
                                                  <ContainerBackgroundImageAndText3 text="Minimum trading days" />
                                                </BackgroundImage13>
                                                <ContainerBackgroundImage14 />
                                                <ContainerBackgroundImage14 />
                                                <ContainerBackgroundImage14 />
                                                <ContainerBackgroundImage14 />
                                                <ContainerBackgroundImage14 />
                                                <BackgroundImage9>
                                                  <ContainerBackgroundImageAndText4 text="3 Days" />
                                                </BackgroundImage9>
                                              </HorizontalBorderBackgroundImage>
                                              <HorizontalBorderBackgroundImage>
                                                <BackgroundImage13 additionalClassNames="w-[231px]">
                                                  <ContainerBackgroundImageAndText3 text="Leverage" />
                                                </BackgroundImage13>
                                                <ContainerBackgroundImage15 />
                                                <ContainerBackgroundImage15 />
                                                <ContainerBackgroundImage15 />
                                                <ContainerBackgroundImage15 />
                                                <ContainerBackgroundImage15 />
                                                <ContainerBackgroundImage15 />
                                              </HorizontalBorderBackgroundImage>
                                              <BackgroundImage5>
                                                <div className="content-stretch flex gap-[20px] items-center pb-[16px] pl-[15px] pt-[14px] relative w-full">
                                                  <BackgroundImage13 additionalClassNames="w-[231px]">
                                                    <div className="content-stretch flex flex-col items-start pb-[0.69px] relative shrink-0 w-full" data-name="Container">
                                                      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#d2d7dc] text-[18px] uppercase w-full">
                                                        <p className="leading-[29.7px]">Price</p>
                                                      </div>
                                                    </div>
                                                  </BackgroundImage13>
                                                  <BackgroundImage9>
                                                    <ContainerBackgroundImageAndText5 text="$80" />
                                                  </BackgroundImage9>
                                                  <BackgroundImage9>
                                                    <div className="content-stretch flex flex-col items-start max-w-[134px] pb-[0.69px] relative shrink-0" data-name="Container">
                                                      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#d2d7dc] text-[16.3px] uppercase whitespace-nowrap">
                                                        <p className="leading-[29.7px]">$189</p>
                                                      </div>
                                                    </div>
                                                  </BackgroundImage9>
                                                  <BackgroundImage9>
                                                    <div className="content-stretch flex flex-col items-start max-w-[134px] pb-[0.69px] relative shrink-0" data-name="Container">
                                                      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#d2d7dc] text-[15.3px] uppercase whitespace-nowrap">
                                                        <p className="leading-[29.7px]">$299</p>
                                                      </div>
                                                    </div>
                                                  </BackgroundImage9>
                                                  <BackgroundImage9>
                                                    <ContainerBackgroundImageAndText5 text="$450" />
                                                  </BackgroundImage9>
                                                  <BackgroundImage9>
                                                    <div className="content-stretch flex flex-col items-start max-w-[134px] pb-[0.69px] relative shrink-0" data-name="Container">
                                                      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#d2d7dc] text-[15.6px] uppercase whitespace-nowrap">
                                                        <p className="leading-[29.7px]">$739</p>
                                                      </div>
                                                    </div>
                                                  </BackgroundImage9>
                                                  <BackgroundImage9>
                                                    <div className="content-stretch flex flex-col items-start max-w-[134px] pb-[0.69px] relative shrink-0" data-name="Container">
                                                      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#d2d7dc] text-[18px] uppercase whitespace-nowrap">
                                                        <p className="leading-[29.7px]">—</p>
                                                      </div>
                                                    </div>
                                                  </BackgroundImage9>
                                                </div>
                                              </BackgroundImage5>
                                              <div className="relative shrink-0 w-full" data-name="Container">
                                                <div className="flex flex-row items-center size-full">
                                                  <div className="content-stretch flex gap-[20px] items-center pl-[15px] py-[15px] relative w-full">
                                                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[231px]" data-name="Container">
                                                      <ContainerBackgroundImageAndText3 text="Payout split" />
                                                    </div>
                                                    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[134px]" data-name="Container">
                                                      <ContainerBackgroundImageAndText4 text="80 / 20" />
                                                    </div>
                                                    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[134px]" data-name="Container">
                                                      <ContainerBackgroundImageAndText4 text="80 / 20" />
                                                    </div>
                                                    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[134px]" data-name="Container">
                                                      <ContainerBackgroundImageAndText4 text="80 / 20" />
                                                    </div>
                                                    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[134px]" data-name="Container">
                                                      <ContainerBackgroundImageAndText4 text="80 / 20" />
                                                    </div>
                                                    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[134px]" data-name="Container">
                                                      <ContainerBackgroundImageAndText4 text="80 / 20" />
                                                    </div>
                                                    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[134px]" data-name="Container">
                                                      <ContainerBackgroundImageAndText4 text="80 / 20" />
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                              <div className="content-stretch flex flex-col items-start pt-[20px] relative shrink-0 w-full" data-name="Margin">
                                                <div className="bg-gradient-to-b from-[rgba(47,153,70,0.51)] relative rounded-[12px] shrink-0 to-[#0c0c0c] to-[60%] w-full" data-name="Background+Border">
                                                  <div aria-hidden="true" className="absolute border border-[#d2d7dc] border-solid inset-0 pointer-events-none rounded-[12px]" />
                                                  <div className="content-stretch flex flex-col gap-[20px] items-start p-[41px] relative w-full">
                                                    <BackgroundImage13 additionalClassNames="w-full">
                                                      <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold justify-center leading-[0] relative shrink-0 text-[23px] text-white w-full">
                                                        <p className="leading-[23px]">Calculate cost with Add-Ons</p>
                                                      </div>
                                                    </BackgroundImage13>
                                                    <div className="relative shrink-0 w-full" data-name="Container">
                                                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center relative w-full">
                                                        <div className="relative shrink-0 w-full" data-name="Container">
                                                          <div className="content-stretch flex flex-col items-start px-[59px] relative w-full">
                                                            <div className="content-stretch flex h-[341.38px] items-start justify-center relative shrink-0 w-full" data-name="Container">
                                                              <div className="flex-[1_0_0] min-h-px min-w-px relative self-stretch" data-name="Container">
                                                                <div className="content-stretch flex flex-col items-start pb-[140.47px] pt-[20px] px-[20px] relative size-full">
                                                                  <div className="bg-[rgba(10,43,18,0.42)] relative rounded-[12px] shrink-0 w-full" data-name="Overlay+Border">
                                                                    <div aria-hidden="true" className="absolute border border-[#00b163] border-solid inset-0 pointer-events-none rounded-[12px]" />
                                                                    <div className="content-stretch flex flex-col gap-[10px] items-start p-[21px] relative w-full">
                                                                      <div className="relative shrink-0 w-full" data-name="Container">
                                                                        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center py-[10px] relative w-full">
                                                                          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Heading 2">
                                                                            <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[16px] text-white w-full">
                                                                              <p className="leading-[24px]">Choose Metric</p>
                                                                            </div>
                                                                          </div>
                                                                        </div>
                                                                      </div>
                                                                      <div className="relative shrink-0 w-full" data-name="Container">
                                                                        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.59px] items-start pb-[5.01px] relative w-full">
                                                                          <div className="content-stretch flex font-['Manrope:SemiBold',sans-serif] font-semibold gap-[2px] items-start leading-[0] relative shrink-0 text-[14px] w-full whitespace-nowrap" data-name="Paragraph">
                                                                            <div className="flex flex-col justify-center relative shrink-0 text-white">
                                                                              <p className="leading-[23.1px]">Challenge</p>
                                                                            </div>
                                                                            <div className="flex flex-col justify-center relative shrink-0 text-[#d94141]">
                                                                              <p className="leading-[23.1px]">*</p>
                                                                            </div>
                                                                          </div>
                                                                          <div className="bg-[#0c0c0c] min-h-[40px] relative rounded-[4px] shrink-0 w-full" data-name="Background+Border">
                                                                            <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[4px]" />
                                                                            <div className="content-stretch flex items-start justify-between min-h-[inherit] pl-[13px] pr-[11px] py-[13px] relative w-full">
                                                                              <BackgroundImage13 additionalClassNames="w-[371px]">
                                                                                <div className="flex flex-col font-['Manrope:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-white whitespace-nowrap">
                                                                                  <p className="leading-[23.1px]">Select value</p>
                                                                                </div>
                                                                              </BackgroundImage13>
                                                                              <div className="relative shrink-0 w-[8px]" data-name="Container">
                                                                                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pb-[7.54px] pt-[6.55px] relative w-full">
                                                                                  <ContainerBackgroundImage16 additionalClassNames="flex-col" />
                                                                                </div>
                                                                              </div>
                                                                            </div>
                                                                          </div>
                                                                        </div>
                                                                      </div>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                              <div className="flex-[1_0_0] min-h-px min-w-px relative self-stretch" data-name="Container">
                                                                <div className="content-stretch flex flex-col items-start p-[20px] relative size-full">
                                                                  <div className="bg-[rgba(10,43,18,0.42)] rounded-[12px] shrink-0 sticky top-0 w-full" data-name="Overlay+Border">
                                                                    <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[12px]" />
                                                                    <div className="content-stretch flex flex-col items-start pb-[21px] pt-[20px] px-[21px] relative w-full">
                                                                      <div className="relative shrink-0 w-full" data-name="Container">
                                                                        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[20px] items-start relative w-full">
                                                                          <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="Container">
                                                                            <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
                                                                              <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Container">
                                                                                <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px pb-[0.69px] relative" data-name="Container">
                                                                                  <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[18px] text-white w-full">
                                                                                    <p className="leading-[29.7px]">Summary of Costs</p>
                                                                                  </div>
                                                                                </div>
                                                                              </div>
                                                                              <div className="bg-[rgba(255,255,255,0.11)] content-stretch flex flex-col items-center pb-[6px] pt-[5px] relative rounded-[20px] shrink-0 size-[20px]" data-name="Button - Toggle details">
                                                                                <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
                                                                                  <ContainerBackgroundImage16 />
                                                                                </div>
                                                                              </div>
                                                                            </div>
                                                                            <div className="content-stretch flex flex-col gap-[5px] items-start max-h-[2000px] overflow-clip relative shrink-0 w-full" data-name="Container">
                                                                              <div className="bg-[rgba(255,255,255,0.11)] h-[28px] relative rounded-[4px] shrink-0 w-full" data-name="Overlay">
                                                                                <div className="flex flex-row justify-center size-full">
                                                                                  <div className="content-stretch flex items-start justify-center px-[10px] py-[2px] relative size-full">
                                                                                    <ContainerBackgroundImageAndText6 text="Name" additionalClassNames="w-[349.55px]" />
                                                                                    <ContainerBackgroundImageAndText6 text="Total" additionalClassNames="w-[33.45px]" />
                                                                                  </div>
                                                                                </div>
                                                                              </div>
                                                                              <div className="content-stretch flex flex-col items-start pt-[10px] relative shrink-0 w-full" data-name="Container">
                                                                                <div className="content-stretch flex items-start justify-center pb-[6px] relative shrink-0 w-full" data-name="HorizontalBorder">
                                                                                  <div aria-hidden="true" className="absolute border-[#ddd] border-b border-dashed inset-0 pointer-events-none" />
                                                                                  <BackgroundImage13 additionalClassNames="w-[362.78px]">
                                                                                    <div className="capitalize flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[14px] text-white whitespace-nowrap">
                                                                                      <p className="leading-[23.1px]">Challenge</p>
                                                                                    </div>
                                                                                  </BackgroundImage13>
                                                                                  <BackgroundImage13 additionalClassNames="w-[40.22px]">
                                                                                    <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[14px] text-white whitespace-nowrap">
                                                                                      <p className="leading-[23.1px]">$ 0.00</p>
                                                                                    </div>
                                                                                  </BackgroundImage13>
                                                                                </div>
                                                                              </div>
                                                                            </div>
                                                                          </div>
                                                                          <div className="content-stretch flex flex-col items-start pb-[11px] relative shrink-0 w-full" data-name="HorizontalBorder">
                                                                            <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.1)] border-b border-solid inset-0 pointer-events-none" />
                                                                            <div className="h-[31.69px] relative shrink-0 w-full" data-name="Container">
                                                                              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
                                                                                <ContainerBackgroundImage20 text="Total" />
                                                                                <ContainerBackgroundImage20 text="$ 0.00" />
                                                                              </div>
                                                                            </div>
                                                                          </div>
                                                                          <div className="content-stretch flex flex-col items-start pb-[10px] relative shrink-0 w-full" data-name="Container">
                                                                            <div className="bg-[#00b163] min-h-[40px] relative rounded-[4px] shrink-0 w-full" data-name="Button">
                                                                              <div className="flex flex-row items-center justify-center min-h-[inherit] size-full">
                                                                                <div className="content-stretch flex items-center justify-center min-h-[inherit] px-[20px] py-[10px] relative w-full">
                                                                                  <div className="content-stretch flex flex-col items-center overflow-clip relative shrink-0" data-name="Container">
                                                                                    <div className="flex flex-col font-['Manrope:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#0c0c0c] text-[14px] text-center whitespace-nowrap">
                                                                                      <p className="leading-[23.1px]">Add To Cart</p>
                                                                                    </div>
                                                                                  </div>
                                                                                </div>
                                                                              </div>
                                                                            </div>
                                                                          </div>
                                                                        </div>
                                                                      </div>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-center justify-center py-px relative shrink-0 w-full" data-name="Background+Border">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-[99.83%] left-[2.83%] max-w-none top-0 w-[94.33%]" src={imgBackgroundBorder} />
              </div>
              <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.11)] border-b border-solid border-t inset-0 pointer-events-none" />
              <div className="relative shrink-0 w-[1290px]" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[0.01px] items-start py-[100px] relative w-full">
                  <div className="content-stretch flex flex-col items-start pb-[50px] relative shrink-0 w-full" data-name="Margin">
                    <div className="content-stretch flex gap-[50px] h-[53px] items-start relative shrink-0 w-full" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0 w-[413.33px]" data-name="Container">
                        <HeadingBackgroundImageAndText text="What we provide" />
                      </div>
                      <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0 w-[826.67px]" data-name="Container">
                        <ContainerBackgroundImage17 text="Turn your trading skill into capital. Pass the Capital Mint evaluation and trade with a professional account. Your" text1="strategy, our funding." />
                      </div>
                    </div>
                  </div>
                  <div className="h-[854.73px] relative shrink-0 w-full" data-name="Container">
                    <div className="absolute backdrop-blur-[1.5px] bg-gradient-to-b content-stretch flex flex-col from-[rgba(10,43,18,0.42)] items-start left-0 min-h-[450px] pb-[30px] pt-[16px] px-[30px] right-[440px] rounded-[12px] to-[#0c0c0c] to-[60%] top-0" data-name="Background+OverlayBlur">
                      <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[12px] shadow-[0px_-1px_0px_0px_rgba(82,255,125,0.16),0px_0px_0px_1px_rgba(255,255,255,0.12)]" data-name="Overlay+Shadow" />
                      <BackgroundImage8 additionalClassNames="h-[463.56px] opacity-85 w-[850px]">
                        <img alt="" className="absolute h-[122.24%] left-0 max-w-none top-[-11.12%] w-full" src={imgImage1} />
                      </BackgroundImage8>
                      <div className="content-stretch flex flex-col items-start pb-[15px] relative shrink-0 w-full" data-name="Margin">
                        <HeadingBackgroundImageAndText1 text="We help Traders Grow" />
                      </div>
                      <div className="h-[86.17px] max-w-[850px] relative shrink-0 w-[430px]" data-name="Margin">
                        <div className="absolute content-stretch flex flex-col items-start left-0 max-w-[850px] top-[-0.61px] w-[430px]" data-name="Container">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
                            <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#d2d7dc] text-[0px] text-[16px] w-full">
                              <p className="leading-[26.4px] mb-0">We streamline professional funding. With transparent</p>
                              <p className="leading-[26.4px] mb-0">targets, rapid approvals, and integrated tools, you’re free</p>
                              <p>
                                <span className="font-['Manrope:Regular',sans-serif] font-normal leading-[26.4px]">{`to do what you do best: `}</span>
                                <span className="font-['Manrope:Bold',sans-serif] font-bold leading-[26.4px]">TRADE</span>
                                <span className="font-['Manrope:Regular',sans-serif] font-normal leading-[26.4px]">.</span>
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="h-[263px] shrink-0 w-full" data-name="Container" />
                      <div className="content-stretch flex flex-col items-start pb-[1.3px] pt-[2px] relative shrink-0 w-full" data-name="Container">
                        <div className="content-stretch flex gap-[13px] h-[24px] items-start justify-center relative shrink-0" data-name="Link">
                          <ContainerBackgroundImageAndText7 text="Get Started Now" />
                          <div className="content-stretch flex items-center relative self-stretch shrink-0" data-name="Container">
                            <SvgBackgroundImage1 />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute backdrop-blur-[1.5px] bg-gradient-to-b content-stretch flex flex-col from-[rgba(10,43,18,0.42)] items-start justify-end left-[880px] min-h-[450px] pb-[30px] pt-[213.6px] px-[30px] right-0 rounded-[12px] to-[#0c0c0c] to-[60%] top-0" data-name="Background+OverlayBlur">
                      <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[12px] shadow-[0px_-1px_0px_0px_rgba(82,255,125,0.16),0px_0px_0px_1px_rgba(255,255,255,0.12)]" data-name="Overlay+Shadow" />
                      <BackgroundImage8 additionalClassNames="h-[463.56px] w-[410px]">
                        <img alt="" className="absolute h-[46.23%] left-0 max-w-none top-0 w-full" src={imgImage2} />
                      </BackgroundImage8>
                      <div className="content-stretch flex flex-col items-start pb-[13px] relative shrink-0 w-full" data-name="Margin">
                        <div className="content-stretch flex flex-col items-start pb-[7.39px] relative shrink-0 w-full" data-name="Container">
                          <div className="overflow-clip relative shrink-0 size-[45px]" data-name="SVG">
                            <div className="absolute inset-[-0.05%_11.39%_0_11.32%]" data-name="Group">
                              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34.7784 45.0234">
                                <g id="Group">
                                  <path d={svgPaths.p2e03e100} fill="var(--fill-0, white)" id="Vector" />
                                  <path d={svgPaths.p33ffeec0} fill="var(--fill-0, white)" id="Vector_2" />
                                  <path d={svgPaths.pfd82e00} fill="var(--fill-0, white)" id="Vector_3" />
                                </g>
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start pb-[15px] relative shrink-0 w-full" data-name="Margin">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
                          <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold justify-center leading-[0] relative shrink-0 text-[18px] text-white w-full">
                            <p className="leading-[27px]">Unlock a Live Funded Account</p>
                          </div>
                        </div>
                      </div>
                      <div className="h-[86.17px] relative shrink-0 w-full" data-name="Margin">
                        <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[-0.61px]" data-name="Container">
                          <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[26.4px] relative shrink-0 text-[#d2d7dc] text-[16px] whitespace-nowrap">
                            <p className="mb-0">A direct route to managing a live account. Pass</p>
                            <p className="mb-0">our evaluation, trade with our capital, and build</p>
                            <p>the skills for long-term profitability.</p>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start pb-[1.3px] pt-[2px] relative shrink-0 w-full" data-name="Container">
                        <div className="content-stretch flex gap-[13px] h-[24px] items-start justify-center relative shrink-0" data-name="Link">
                          <ContainerBackgroundImageAndText7 text="Get funded" />
                          <div className="content-stretch flex items-center relative self-stretch shrink-0" data-name="Container">
                            <SvgBackgroundImage1 />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute backdrop-blur-[1.5px] bg-gradient-to-b content-stretch flex flex-col from-[rgba(10,43,18,0.42)] items-start left-0 min-h-[350px] p-[30px] right-[880px] rounded-[12px] to-[#0c0c0c] to-[60%] top-[493.56px]" data-name="Background+OverlayBlur">
                      <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[12px] shadow-[0px_-1px_0px_0px_rgba(82,255,125,0.16),0px_0px_0px_1px_rgba(255,255,255,0.12)]" data-name="Overlay+Shadow" />
                      <ImageBackgroundImage />
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Margin:align-flex-start">
                        <div className="content-stretch flex flex-col items-start pb-[40px] relative shrink-0 w-[84px]" data-name="Margin">
                          <BackgroundBorderOverlayBlurBackgroundImage>
                            <BackgroundImage12 additionalClassNames="h-[45px] max-w-[84px] w-[20.44px]">
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col items-start left-1/2 max-w-[84px] top-1/2" data-name="Mask">
                                <div className="content-stretch flex flex-col h-[45px] items-center justify-center overflow-clip relative shrink-0 w-[20.44px]" data-name="circle.svg fill">
                                  <CircleSvgBackgroundImage />
                                </div>
                              </div>
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col items-start left-[calc(50%+0.28px)] max-w-[84px] top-1/2" data-name="Container">
                                <HeadingBackgroundImageAndText2 text="1" />
                              </div>
                            </BackgroundImage12>
                          </BackgroundBorderOverlayBlurBackgroundImage>
                        </div>
                      </div>
                      <div className="backdrop-blur-[3.5px] bg-gradient-to-b from-[rgba(5,48,8,0.24)] relative rounded-[10px] shrink-0 to-[rgba(2,30,4,0.36)] w-full" data-name="Background+HorizontalBorder+OverlayBlur">
                        <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.12)] border-solid border-t inset-0 pointer-events-none rounded-[10px]" />
                        <div className="content-stretch flex flex-col items-start pb-[25px] pt-[26px] px-[25px] relative w-full">
                          <MarginBackgroundImage>
                            <HeadingBackgroundImageAndText1 text="Choose a Challenge" />
                          </MarginBackgroundImage>
                          <MarginBackgroundImage1 text="Scale your strategy with the right" text1="funded account." />
                          <div className="relative shrink-0 w-full" data-name="Container">
                            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[1.3px] pt-[2px] relative w-full">
                              <div className="content-stretch flex gap-[13px] h-[24px] items-start justify-center relative shrink-0" data-name="Link">
                                <ContainerBackgroundImageAndText8 text="Get funded" />
                                <div className="content-stretch flex items-center relative self-stretch shrink-0" data-name="Container">
                                  <SvgBackgroundImage1 />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute backdrop-blur-[1.5px] bg-gradient-to-b content-stretch flex flex-col from-[rgba(10,43,18,0.42)] items-start left-[440px] min-h-[350px] p-[30px] right-[440px] rounded-[12px] to-[#0c0c0c] to-[60%] top-[493.56px]" data-name="Background+OverlayBlur">
                      <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[12px] shadow-[0px_-1px_0px_0px_rgba(82,255,125,0.16),0px_0px_0px_1px_rgba(255,255,255,0.12)]" data-name="Overlay+Shadow" />
                      <ImageBackgroundImage />
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Margin:align-flex-start">
                        <div className="content-stretch flex flex-col items-start pb-[40px] relative shrink-0 w-[84px]" data-name="Margin">
                          <BackgroundBorderOverlayBlurBackgroundImage>
                            <BackgroundImage12 additionalClassNames="h-[45px] max-w-[84px] w-[27.19px]">
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col items-start left-1/2 max-w-[84px] top-1/2" data-name="Mask">
                                <div className="content-stretch flex flex-col h-[45px] items-center justify-center overflow-clip relative shrink-0 w-[27.19px]" data-name="circle.svg fill">
                                  <CircleSvgBackgroundImage />
                                </div>
                              </div>
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col items-start left-[calc(50%+0.4px)] max-w-[84px] top-1/2" data-name="Container">
                                <HeadingBackgroundImageAndText2 text="2" />
                              </div>
                            </BackgroundImage12>
                          </BackgroundBorderOverlayBlurBackgroundImage>
                        </div>
                      </div>
                      <div className="backdrop-blur-[3.5px] bg-gradient-to-b from-[rgba(5,48,8,0.24)] relative rounded-[10px] shrink-0 to-[rgba(2,30,4,0.36)] w-full" data-name="Background+HorizontalBorder+OverlayBlur">
                        <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.12)] border-solid border-t inset-0 pointer-events-none rounded-[10px]" />
                        <div className="content-stretch flex flex-col items-start pb-[25px] pt-[26px] px-[25px] relative w-full">
                          <MarginBackgroundImage>
                            <HeadingBackgroundImageAndText1 text="Pass the Challenge" />
                          </MarginBackgroundImage>
                          <MarginBackgroundImage1 text="Champion discipline, consistently hit" text1="targets, and play by the rules." />
                          <div className="relative shrink-0 w-full" data-name="Container">
                            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[1.3px] pt-[2px] relative w-full">
                              <div className="content-stretch flex gap-[13px] h-[24px] items-start justify-center relative shrink-0" data-name="Link">
                                <ContainerBackgroundImageAndText8 text="Get funded" />
                                <div className="content-stretch flex items-center relative self-stretch shrink-0" data-name="Container">
                                  <SvgBackgroundImage1 />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute backdrop-blur-[1.5px] bg-gradient-to-b content-stretch flex flex-col from-[rgba(10,43,18,0.42)] items-start left-[880px] min-h-[350px] p-[30px] right-0 rounded-[12px] to-[#0c0c0c] to-[60%] top-[493.56px]" data-name="Background+OverlayBlur">
                      <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[12px] shadow-[0px_-1px_0px_0px_rgba(82,255,125,0.16),0px_0px_0px_1px_rgba(255,255,255,0.12)]" data-name="Overlay+Shadow" />
                      <ImageBackgroundImage />
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Margin:align-flex-start">
                        <div className="content-stretch flex flex-col items-start pb-[40px] relative shrink-0 w-[84px]" data-name="Margin">
                          <BackgroundBorderOverlayBlurBackgroundImage>
                            <BackgroundImage12 additionalClassNames="h-[45px] max-w-[84px] w-[26.61px]">
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col items-start left-1/2 max-w-[84px] top-1/2" data-name="Mask">
                                <div className="content-stretch flex flex-col h-[45px] items-center justify-center overflow-clip relative shrink-0 w-[26.61px]" data-name="circle.svg fill">
                                  <CircleSvgBackgroundImage />
                                </div>
                              </div>
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col items-start left-[calc(50%+0.19px)] max-w-[84px] top-1/2" data-name="Container">
                                <HeadingBackgroundImageAndText2 text="3" />
                              </div>
                            </BackgroundImage12>
                          </BackgroundBorderOverlayBlurBackgroundImage>
                        </div>
                      </div>
                      <div className="backdrop-blur-[3.5px] bg-gradient-to-b from-[rgba(5,48,8,0.24)] relative rounded-[10px] shrink-0 to-[rgba(2,30,4,0.36)] w-full" data-name="Background+HorizontalBorder+OverlayBlur">
                        <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.12)] border-solid border-t inset-0 pointer-events-none rounded-[10px]" />
                        <div className="content-stretch flex flex-col items-start pb-[25px] pt-[26px] px-[25px] relative w-full">
                          <MarginBackgroundImage>
                            <BackgroundImage2>{`Get Funded & Paid`}</BackgroundImage2>
                          </MarginBackgroundImage>
                          <MarginBackgroundImage1 text="Get funded, grow your capital, and" text1="withdraw profits anytime." />
                          <div className="relative shrink-0 w-full" data-name="Container">
                            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[1.3px] pt-[2px] relative w-full">
                              <div className="content-stretch flex gap-[13px] h-[24px] items-start justify-center relative shrink-0" data-name="Link">
                                <ContainerBackgroundImageAndText8 text="Get funded" />
                                <div className="content-stretch flex items-center relative self-stretch shrink-0" data-name="Container">
                                  <SvgBackgroundImage1 />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-center justify-center pt-[100px] relative shrink-0 w-full" data-name="Container">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-[1290px]" data-name="Container">
                <div className="relative rounded-[12px] shrink-0 w-full" data-name="Background">
                  <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[12px]">
                    <img alt="" className="absolute h-full left-0 max-w-none top-0 w-[116.4%]" src={imgBackground1} />
                  </div>
                  <div className="content-stretch flex flex-col items-start p-[60px] relative w-full">
                    <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[12px] shadow-[0px_-1px_0px_0px_rgba(82,255,125,0.16),0px_0px_0px_1px_rgba(255,255,255,0.12)]" data-name="Overlay+Shadow" />
                    <div className="content-stretch flex flex-col items-start max-w-[1290px] pb-[10px] relative shrink-0 w-[500px]" data-name="Margin">
                      <div className="content-stretch flex flex-col items-start max-w-[1290px] relative shrink-0 w-[500px]" data-name="Container">
                        <HeadingBackgroundImageAndText text="Still have questions?" />
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start max-w-[1290px] pb-[10px] relative shrink-0 w-[500px]" data-name="Margin">
                      <div className="content-stretch flex flex-col items-start max-w-[1290px] relative shrink-0 w-[500px]" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
                          <div className="flex flex-col font-['Manrope:ExtraBold',sans-serif] font-extrabold justify-center leading-[0] relative shrink-0 text-[20px] text-white w-full">
                            <p className="leading-[30px]">We’re here to help—24/7.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start max-w-[1290px] pb-[30px] relative shrink-0 w-[500px]" data-name="Margin">
                      <div className="content-stretch flex flex-col items-start max-w-[1290px] relative shrink-0 w-[500px]" data-name="Container">
                        <ContainerBackgroundImage17 text="Our dedicated team is here to support your trading journey. Get" text1="expert help anytime." />
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pb-[40px] relative shrink-0 w-full" data-name="Margin">
                      <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-full" data-name="List">
                        <div className="content-stretch flex isolate items-center pb-[5px] relative shrink-0 w-full" data-name="Item">
                          <div className="content-stretch flex items-start pr-[13px] relative shrink-0 z-[2]" data-name="Container">
                            <SvgBackgroundImage2 />
                          </div>
                          <ContainerBackgroundImageAndText9 text="Select your challenge" />
                        </div>
                        <div className="content-stretch flex isolate items-center pb-[5px] relative shrink-0 w-full" data-name="Item">
                          <div className="content-stretch flex items-start pr-[13px] relative shrink-0 z-[2]" data-name="Container">
                            <SvgBackgroundImage2 />
                          </div>
                          <ContainerBackgroundImageAndText9 text="Prove your skills" />
                        </div>
                        <div className="content-stretch flex isolate items-center relative shrink-0 w-full" data-name="Item">
                          <div className="content-stretch flex items-start pr-[13px] relative shrink-0 z-[2]" data-name="Container">
                            <SvgBackgroundImage2 />
                          </div>
                          <BackgroundImage1>{`Get funded & paid`}</BackgroundImage1>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
                      <div className="bg-[#39a751] content-stretch flex items-start px-[30px] py-[15px] relative rounded-[8px] shrink-0" data-name="Link">
                        <div className="content-stretch flex gap-[13px] h-[27px] items-start justify-center relative shrink-0" data-name="Container">
                          <ContainerBackgroundImageAndText text="Get Started Now" />
                          <div className="content-stretch flex items-center relative self-stretch shrink-0" data-name="Container">
                            <SvgBackgroundImage />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-center justify-center pb-px relative shrink-0 w-full" data-name="HorizontalBorder">
              <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.11)] border-b border-solid inset-0 pointer-events-none" />
              <div className="relative shrink-0 w-[1290px]" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start py-[100px] relative w-full">
                  <div className="content-stretch flex flex-col items-start pb-[20px] relative shrink-0 w-full" data-name="Margin">
                    <div className="content-stretch flex flex-col items-center pb-[36.39px] relative shrink-0 w-full" data-name="Container">
                      <HeadingBackgroundImage>Rules Designed to Support Traders</HeadingBackgroundImage>
                      <ContainerBackgroundImage18 />
                      <ContainerBackgroundImage19 text="Clear and structured guidelines that encourage disciplined and responsible" text1="trading practices." additionalClassNames="pt-[11px]" />
                    </div>
                  </div>
                  <div className="h-[151.89px] relative shrink-0 w-full" data-name="Margin">
                    <div className="absolute content-stretch flex flex-col gap-[10px] items-center left-0 pb-[45.39px] right-0 top-[-1px]" data-name="Container">
                      <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Heading 3">
                        <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[35px] text-center text-white whitespace-nowrap">
                          <p className="leading-[52.5px]">Frequently Asked Questions</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-center relative shrink-0 w-[560px]" data-name="Container">
                        <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#d2d7dc] text-[0px] text-center whitespace-nowrap">
                          <p className="text-[16px]">
                            <span className="font-['Manrope:Regular',sans-serif] font-normal leading-[24px] text-[#d2d7dc]">{`We have an extensive `}</span>
                            <span className="font-['Manrope:Bold',sans-serif] font-bold leading-[24px] text-[#39a751]">FAQ section</span>
                            <span className="font-['Manrope:Regular',sans-serif] font-normal leading-[24px] text-[#d2d7dc]">{` that explains the rules in detail.`}</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start pb-[50px] relative shrink-0 w-full" data-name="Margin">
                    <div className="backdrop-blur-[1.5px] bg-gradient-to-b from-[rgba(10,43,18,0.42)] relative rounded-[12px] shrink-0 to-[#0c0c0c] to-[60%] w-full" data-name="Background+OverlayBlur">
                      <div className="content-stretch flex flex-col items-start p-[35px] relative w-full">
                        <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[12px] shadow-[0px_-1px_0px_0px_rgba(82,255,125,0.16),0px_0px_0px_1px_rgba(255,255,255,0.12)]" data-name="Overlay+Shadow" />
                        <div className="content-stretch flex flex-col gap-[25px] items-start relative shrink-0 w-full" data-name="Accordion. Open links with Enter or Space, close with Escape, and navigate with Arrow Keys">
                          <DetailsSlotSummaryBackgroundImage>
                            <div className="content-stretch flex h-[27px] items-start relative shrink-0" data-name="Container">
                              <BackgroundImageAndText1 text="What is Capital Mint?" />
                            </div>
                            <div className="content-stretch flex h-[20px] items-start relative shrink-0" data-name="Container">
                              <SvgBackgroundImage3 />
                            </div>
                          </DetailsSlotSummaryBackgroundImage>
                          <DetailsSlotSummaryBackgroundImage>
                            <div className="content-stretch flex h-[27px] items-start relative shrink-0" data-name="Container">
                              <BackgroundImageAndText1 text="How does the Capital Mint crypto trading challenge work?" />
                            </div>
                            <div className="content-stretch flex h-[20px] items-start relative shrink-0" data-name="Container">
                              <SvgBackgroundImage3 />
                            </div>
                          </DetailsSlotSummaryBackgroundImage>
                          <DetailsSlotSummaryBackgroundImage>
                            <div className="content-stretch flex h-[27px] items-start relative shrink-0" data-name="Container">
                              <BackgroundImageAndText1 text="How much funding can I receive?" />
                            </div>
                            <div className="content-stretch flex h-[20px] items-start relative shrink-0" data-name="Container">
                              <SvgBackgroundImage3 />
                            </div>
                          </DetailsSlotSummaryBackgroundImage>
                          <DetailsSlotSummaryBackgroundImage>
                            <div className="content-stretch flex h-[27px] items-start relative shrink-0" data-name="Container">
                              <BackgroundImageAndText1 text="Do I need to risk my own money?" />
                            </div>
                            <div className="content-stretch flex h-[20px] items-start relative shrink-0" data-name="Container">
                              <SvgBackgroundImage3 />
                            </div>
                          </DetailsSlotSummaryBackgroundImage>
                          <DetailsSlotSummaryBackgroundImage>
                            <div className="content-stretch flex h-[27px] items-start relative shrink-0" data-name="Container">
                              <BackgroundImageAndText1 text="What profit split does Capital Mint offer?" />
                            </div>
                            <div className="content-stretch flex h-[20px] items-start relative shrink-0" data-name="Container">
                              <SvgBackgroundImage3 />
                            </div>
                          </DetailsSlotSummaryBackgroundImage>
                          <DetailsSlotSummaryBackgroundImage>
                            <div className="content-stretch flex h-[27px] items-start relative shrink-0" data-name="Container">
                              <BackgroundImageAndText1 text="Are there time limits to complete the challenge?" />
                            </div>
                            <div className="content-stretch flex h-[20px] items-start relative shrink-0" data-name="Container">
                              <SvgBackgroundImage3 />
                            </div>
                          </DetailsSlotSummaryBackgroundImage>
                          <DetailsSlotSummaryBackgroundImage>
                            <div className="content-stretch flex h-[27px] items-start relative shrink-0" data-name="Container">
                              <BackgroundImageAndText1 text="How and when do payouts work?" />
                            </div>
                            <div className="content-stretch flex h-[20px] items-start relative shrink-0" data-name="Container">
                              <SvgBackgroundImage3 />
                            </div>
                          </DetailsSlotSummaryBackgroundImage>
                          <DetailsSlotSummaryBackgroundImage>
                            <div className="content-stretch flex h-[27px] items-start relative shrink-0" data-name="Container">
                              <BackgroundImageAndText1 text="What markets can I trade?" />
                            </div>
                            <div className="content-stretch flex h-[20px] items-start relative shrink-0" data-name="Container">
                              <SvgBackgroundImage3 />
                            </div>
                          </DetailsSlotSummaryBackgroundImage>
                          <DetailsSlotSummaryBackgroundImage>
                            <div className="content-stretch flex h-[27px] items-start relative shrink-0" data-name="Container">
                              <BackgroundImageAndText1 text="What makes Capital Mint different from other prop firms?" />
                            </div>
                            <div className="content-stretch flex h-[20px] items-start relative shrink-0" data-name="Container">
                              <SvgBackgroundImage3 />
                            </div>
                          </DetailsSlotSummaryBackgroundImage>
                          <DetailsSlotSummaryBackgroundImage>
                            <div className="content-stretch flex h-[27px] items-start relative shrink-0" data-name="Container">
                              <BackgroundImageAndText1 text="Is Capital Mint a live trading account or a demo?" />
                            </div>
                            <div className="content-stretch flex h-[20px] items-start relative shrink-0" data-name="Container">
                              <SvgBackgroundImage3 />
                            </div>
                          </DetailsSlotSummaryBackgroundImage>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-name="Container">
              <div className="flex flex-col items-center justify-center size-full">
                <div className="content-stretch flex flex-col items-center justify-center px-[15px] relative w-full">
                  <div className="content-stretch flex flex-col gap-[10px] items-start pb-[110px] pt-[120px] relative shrink-0 w-[1290px]" data-name="Container">
                    <div className="content-stretch flex flex-col items-start pb-[80px] relative shrink-0 w-full" data-name="Margin">
                      <div className="content-stretch flex flex-col gap-[6px] items-center pb-[1.39px] relative shrink-0 w-full" data-name="Container">
                        <HeadingBackgroundImage>{`Join Capital Mint's Community`}</HeadingBackgroundImage>
                        <ContainerBackgroundImage18 />
                        <ContainerBackgroundImage19 text="Get real-time market insights, trading discussions, and launch updates." text1="Connect with serious crypto traders inside our Socials" additionalClassNames="pt-[14px]" />
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
                        <div className="relative shrink-0 w-full" data-name="List">
                          <div className="content-stretch flex gap-[33.2px] items-start pb-[10px] pl-[396.98px] pr-[427px] relative w-full">
                            <div className="bg-[rgba(255,255,255,0)] content-stretch flex flex-col items-start pb-[12.98px] pt-[14.18px] px-[15px] relative shrink-0 size-[50px]" data-name="Item → LinkedIn">
                              <div aria-hidden="true" className="absolute border border-[#0a66c2] border-solid inset-0 pointer-events-none shadow-[0px_0px_10px_0px_rgba(0,0,0,0.5)]" />
                              <SvgBackgroundImage5>
                                <path d={svgPaths.p2b87bf00} fill="var(--fill-0, #0A66C2)" id="Vector" />
                              </SvgBackgroundImage5>
                            </div>
                            <div className="content-stretch flex flex-col items-start pb-[14.4px] pt-[15.6px] px-[15px] relative shrink-0 size-[50px]" data-name="Item → Link - Twitter">
                              <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none" />
                              <BackgroundImage7>
                                <g id="SVG">
                                  <path d={svgPaths.pea35300} fill="var(--fill-0, white)" id="Vector" />
                                </g>
                              </BackgroundImage7>
                            </div>
                            <div className="content-stretch flex flex-col items-start pb-[12.98px] pt-[14.18px] px-[15px] relative shrink-0 size-[50px]" data-name="Item → Link - Instagram">
                              <div aria-hidden="true" className="absolute border border-[#e4405f] border-solid inset-0 pointer-events-none" />
                              <BackgroundImage4>
                                <g clipPath="url(#clip0_2_31072)" id="SVG">
                                  <path d={svgPaths.p7965c00} fill="var(--fill-0, #E4405F)" id="Vector" />
                                </g>
                                <defs>
                                  <clipPath id="clip0_2_31072">
                                    <rect fill="white" height="22.8438" width="20" />
                                  </clipPath>
                                </defs>
                              </BackgroundImage4>
                            </div>
                            <div className="content-stretch flex flex-col items-start pb-[12.98px] pt-[14.18px] px-[15px] relative shrink-0 size-[50px]" data-name="Item → Link - Discord">
                              <div aria-hidden="true" className="absolute border border-[#5865f2] border-solid inset-0 pointer-events-none" />
                              <BackgroundImage4>
                                <g clipPath="url(#clip0_2_31090)" id="SVG">
                                  <path d={svgPaths.p15897cc0} fill="var(--fill-0, #5865F2)" id="Vector" />
                                </g>
                                <defs>
                                  <clipPath id="clip0_2_31090">
                                    <rect fill="white" height="22.8438" width="20" />
                                  </clipPath>
                                </defs>
                              </BackgroundImage4>
                            </div>
                            <div className="content-stretch flex flex-col items-start pb-[12.98px] pt-[14.18px] px-[15px] relative shrink-0 size-[50px]" data-name="Item → Link - Telegram">
                              <div aria-hidden="true" className="absolute border border-[#229ed9] border-solid inset-0 pointer-events-none" />
                              <SvgBackgroundImage5>
                                <path d={svgPaths.p1118fd00} fill="var(--fill-0, #229ED9)" id="Vector" />
                              </SvgBackgroundImage5>
                            </div>
                            <div className="content-stretch flex flex-col items-start pb-[15.52px] pt-[16.71px] px-[15px] relative shrink-0 size-[50px]" data-name="Item → Link - Youtube">
                              <div aria-hidden="true" className="absolute border border-[red] border-solid inset-0 pointer-events-none" />
                              <div className="h-[17.766px] relative shrink-0 w-[20px]" data-name="SVG">
                                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 17.7656">
                                  <g id="SVG">
                                    <path d={svgPaths.p2e698f00} fill="var(--fill-0, #FF0000)" id="Vector" />
                                  </g>
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="-translate-x-1/2 absolute content-stretch flex flex-col items-center left-[calc(50%-7.5px)] px-[307.5px] top-[7245.09px] w-[1905px]" data-name="Footer:margin">
            <div className="content-stretch flex flex-col items-start max-w-[1290px] relative shrink-0 w-[1290px]" data-name="Footer">
              <div className="content-stretch flex gap-[20px] h-[175px] items-start justify-center py-[50px] relative shrink-0 w-full" data-name="Container">
                <div className="content-stretch flex flex-col items-start justify-center relative self-stretch shrink-0 w-[416.66px]" data-name="Container">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Figure">
                      <div className="aspect-[416.6600036621094/75] content-stretch flex items-start max-w-[416.6600036621094px] overflow-clip relative shrink-0" data-name="Green-1.svg">
                        <div className="content-stretch flex flex-col h-[75px] items-center justify-center overflow-clip relative shrink-0 w-[416.66px]" data-name="Green-1.svg fill">
                          <div className="h-[75px] relative shrink-0 w-[457.439px]" data-name="Green-1.svg">
                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 457.439 75">
                              <g clipPath="url(#clip0_2_31054)" id="Green-1.svg">
                                <g id="Group">
                                  <g id="Group_2">
                                    <path d={svgPaths.p1eac8140} fill="var(--fill-0, white)" id="Vector" />
                                    <path d={svgPaths.p3ee45f00} fill="var(--fill-0, white)" id="Vector_2" />
                                    <path d={svgPaths.p16cbeb80} fill="var(--fill-0, white)" id="Vector_3" />
                                    <path d={svgPaths.p145a35f0} fill="var(--fill-0, white)" id="Vector_4" />
                                    <path d={svgPaths.p8c58100} fill="var(--fill-0, white)" id="Vector_5" />
                                    <path d={svgPaths.p3cb259f0} fill="var(--fill-0, white)" id="Vector_6" />
                                    <path d={svgPaths.p39772d00} fill="var(--fill-0, white)" id="Vector_7" />
                                  </g>
                                  <g id="Group_3">
                                    <path d={svgPaths.p2372c440} fill="var(--fill-0, white)" id="Vector_8" />
                                    <path d={svgPaths.pf88cd80} fill="var(--fill-0, white)" id="Vector_9" />
                                    <path d={svgPaths.p2305b8f0} fill="var(--fill-0, white)" id="Vector_10" />
                                    <path d={svgPaths.pfb23100} fill="var(--fill-0, white)" id="Vector_11" />
                                  </g>
                                  <path d={svgPaths.p1457c080} fill="url(#paint0_linear_2_31054)" id="Vector_12" />
                                  <path d={svgPaths.p1457c080} fill="url(#paint1_linear_2_31054)" id="Vector_13" />
                                </g>
                              </g>
                              <defs>
                                <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_2_31054" x1="-70.3438" x2="146.429" y1="33.4971" y2="41.5645">
                                  <stop stopColor="#F8ED9F" />
                                  <stop offset="1" stopColor="#BA8B49" />
                                </linearGradient>
                                <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_2_31054" x1="-6.00066" x2="86.8705" y1="3.90165" y2="75.4931">
                                  <stop stopColor="#ECF7B8" />
                                  <stop offset="0.685" stopColor="#5BD432" />
                                  <stop offset="1" stopColor="#30380C" />
                                </linearGradient>
                                <clipPath id="clip0_2_31054">
                                  <rect fill="white" height="75" width="457.439" />
                                </clipPath>
                              </defs>
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start justify-center relative self-stretch shrink-0 w-[416.67px]" data-name="Container">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
                      <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#d2d7dc] text-[14px] w-full">
                        <p className="leading-[23.1px]">Subscribe to receive news, guides and product updates.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start justify-center relative self-stretch shrink-0 w-[416.66px]" data-name="Container">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
                    <div className="bg-[rgba(0,0,0,0.55)] relative rounded-[10px] shrink-0 w-full" data-name="Form">
                      <div aria-hidden="true" className="absolute border-2 border-[rgba(255,255,255,0.12)] border-solid inset-0 pointer-events-none rounded-[10px]" />
                      <div className="content-stretch flex gap-[10px] items-start p-[7px] relative w-full">
                        <div className="flex-[1_0_0] h-[45px] min-h-px min-w-px relative rounded-[10px]" data-name="Input - Email address">
                          <div className="overflow-clip rounded-[inherit] size-full">
                            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[15px] py-[11.5px] relative size-full">
                              <div className="content-stretch flex flex-col items-start opacity-60 overflow-clip relative shrink-0 w-full" data-name="Container">
                                <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#d2d7dc] text-[16px] w-full">
                                  <p className="leading-[normal]">Email address *</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="bg-[#39a751] min-h-[45px] relative rounded-[6px] shrink-0" data-name="Button">
                          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center min-h-[inherit] pb-[10.54px] pt-[10.46px] px-[20px] relative">
                            <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white whitespace-nowrap">
                              <p className="leading-[23.1px]">Subscribe Now</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start py-px relative shrink-0 w-full" data-name="Border">
                <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.11)] border-b border-solid border-t inset-0 pointer-events-none" />
                <BackgroundImage13 additionalClassNames="w-full">
                  <BackgroundImage3 additionalClassNames="py-[10px]">{`General Disclosure: `}</BackgroundImage3>
                  <div className="content-stretch flex flex-col items-start pt-[13.94px] relative shrink-0" data-name="Margin">
                    <div className="content-stretch flex flex-col gap-[21px] items-start pb-[0.585px] pr-[5.36px] relative shrink-0 text-[13px] text-white whitespace-nowrap" data-name="Paragraph">
                      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[21.45px] relative shrink-0">
                        <p className="mb-0">All trading activities performed using our trading platform are executed in a simulated environment. Please note that, we only offer virtual demo accounts where live market conditions are simulated and any reference</p>
                        <p className="mb-0">to “funded” used on our website or in any of our terms and conditions is a reference to virtual funding only. Furthermore, users should be aware that the trading results in this environment do not reflect real trading</p>
                        <p>outcomes.</p>
                      </div>
                      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[21.45px] relative shrink-0">
                        <p className="mb-0">The simulated trading environment in our trading platform is specifically designed for educational and evaluation purposes only. The “funds” provided to you for the evaluation are Simulated and do not represent any</p>
                        <p>form of real currency and therefore you have no right to possess those simulated funds beyond the scope of their use within the trading portal and for the sole purpose of the evaluation.</p>
                      </div>
                      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[21.45px] relative shrink-0">
                        <p className="mb-0">Hypothetical and/or simulated performance results have fundamental limitations as they do not represent real trading conditions. Moreover, since the trades have not been executed, the results may have under- or</p>
                        <p className="mb-0">over-compensated for the impact of any market factors, such as lack of liquidity. We do not make any representation that any account will or is likely to achieve profits or losses similar to those shown in hypothetical</p>
                        <p>results.</p>
                      </div>
                      <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[0px] whitespace-pre">
                        <p className="mb-0">
                          <span className="font-['Manrope:Bold',sans-serif] font-bold leading-[21.45px]">{`Evaluation disclaimer:  `}</span>
                          <span className="font-['Manrope:Regular',sans-serif] font-normal leading-[21.45px]">Trader accounts aim to simulate trading that can be closely aligned, including, commissions and spreads. However, the evaluation is challenging and may not be suitable for individuals with</span>
                        </p>
                        <p className="font-['Manrope:Regular',sans-serif] font-normal leading-[21.45px] mb-0">limited or no trading experience. Capital Mint’s evaluation program is intentionally rigorous and designed to verify a trader’s risk-management skill and strategy discipline before any proprietary capital is allocated. Most</p>
                        <p className="font-['Manrope:Regular',sans-serif] font-normal leading-[21.45px] mb-0">applicants do not pass on their first attempt and there is no guarantee that your performance will improve or that you will pass any future evaluations. Prospective traders should purchase an evaluation only if they are</p>
                        <p className="font-['Manrope:Regular',sans-serif] font-normal leading-[21.45px]">confident in their trading ability and accept the risk of not qualifying for a funded account.</p>
                      </div>
                    </div>
                  </div>
                  <BackgroundImage3 additionalClassNames="pb-[10px] pt-[25px]">Corporate Disclosures:</BackgroundImage3>
                  <div className="content-stretch flex flex-col items-start pt-[14.215px] relative shrink-0" data-name="Margin">
                    <div className="content-stretch flex flex-col font-['Manrope:Regular',sans-serif] font-normal gap-[21.095px] items-start pr-[21px] relative shrink-0 text-[13px] text-white whitespace-nowrap" data-name="Paragraph">
                      <div className="flex flex-col justify-center leading-[21.45px] relative shrink-0">
                        <p className="mb-0">FNX Capital FZCO (with a trading name of Capital Mint), a company incorporated in the United Arab Emirate, with Trade License number: 68143, and registered offices at: DSO Ifza, Dubai Silicon Oasis, Dubai, UAE. The</p>
                        <p>website Capitalmint.io is owned and operated by Capital Mint.</p>
                      </div>
                      <div className="flex flex-col justify-center leading-[0] relative shrink-0">
                        <p className="leading-[21.45px]">Capital Mint does not offer services to residents of specified jurisdictions, including any jurisdictions on the FATF and EU/UN sanctions lists (as detailed in our AML Policy).</p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[15px] relative shrink-0" data-name="Margin">
                    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Figure">
                        <div className="h-[56.84px] relative shrink-0 w-[316px]" data-name="card_icons_2-300x54.webp">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img alt="" className="absolute h-[100.07%] left-0 max-w-none top-[-0.04%] w-full" src={imgCardIcons2300X54Webp} />
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Figcaption">
                          <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white whitespace-nowrap">
                            <p className="leading-[23.1px]">Payment Methods</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </BackgroundImage13>
              </div>
              <div className="content-stretch flex gap-[50px] items-end justify-center pb-[40px] pt-[39px] relative shrink-0 w-full" data-name="Container">
                <div className="content-stretch flex flex-col items-start pb-[4.9px] relative shrink-0 w-[413.33px]" data-name="Container">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
                    <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.4)] w-full">
                      <p className="leading-[18.2px]">Copyright © 2026 - Capital Mint. All rights reserved.</p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-end relative shrink-0 w-[826.67px]" data-name="Container">
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                    <div className="content-stretch flex gap-[35px] items-center relative shrink-0" data-name="Container">
                      <ContainerBackgroundImageAndText10 text="Privacy Policy" />
                      <ContainerBackgroundImageAndText10 text="Terms Of Use" />
                      <ContainerBackgroundImageAndText10 text="Complaints Policy" />
                      <ContainerBackgroundImageAndText10 text="AML Policy" />
                      <ContainerBackgroundImageAndText10 text="Cookie Policy" />
                      <ContainerBackgroundImageAndText10 text="Risk Disclosures" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute h-[0.01px] left-0 right-[15px] top-0" data-name="Header">
            <div className="absolute content-stretch flex flex-col items-center left-0 right-0 top-0" data-name="Container">
              <div className="content-stretch flex h-[75px] items-start justify-center max-w-[1290px] min-h-[75px] relative shrink-0 w-[1290px]" data-name="Container">
                <div className="content-stretch flex items-center relative self-stretch shrink-0 w-[288.08px]" data-name="Container">
                  <div className="content-stretch flex flex-col h-[35px] items-start relative shrink-0" data-name="Link">
                    <div className="h-[35px] relative shrink-0 w-[213.47px]" data-name="Img - Capital Mint">
                      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 213.47 35.0002">
                        <g clipPath="url(#clip0_2_31036)" id="Img - Capital Mint">
                          <g id="Group">
                            <g id="Group_2">
                              <path d={svgPaths.p20527880} fill="var(--fill-0, white)" id="Vector" />
                              <path d={svgPaths.pc1a9100} fill="var(--fill-0, white)" id="Vector_2" />
                              <path d={svgPaths.p3677f780} fill="var(--fill-0, white)" id="Vector_3" />
                              <path d={svgPaths.p2c2f9780} fill="var(--fill-0, white)" id="Vector_4" />
                              <path d={svgPaths.pe460f80} fill="var(--fill-0, white)" id="Vector_5" />
                              <path d={svgPaths.p18dde080} fill="var(--fill-0, white)" id="Vector_6" />
                              <path d={svgPaths.p1828b140} fill="var(--fill-0, white)" id="Vector_7" />
                            </g>
                            <g id="Group_3">
                              <path d={svgPaths.pd564800} fill="var(--fill-0, white)" id="Vector_8" />
                              <path d={svgPaths.p23863a00} fill="var(--fill-0, white)" id="Vector_9" />
                              <path d={svgPaths.p35730000} fill="var(--fill-0, white)" id="Vector_10" />
                              <path d={svgPaths.p3117b500} fill="var(--fill-0, white)" id="Vector_11" />
                            </g>
                            <path d={svgPaths.p2787c700} fill="url(#paint0_linear_2_31036)" id="Vector_12" />
                            <path d={svgPaths.p2787c700} fill="url(#paint1_linear_2_31036)" id="Vector_13" />
                          </g>
                        </g>
                        <defs>
                          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_2_31036" x1="-32.8267" x2="68.3326" y1="15.632" y2="19.3968">
                            <stop stopColor="#F8ED9F" />
                            <stop offset="1" stopColor="#BA8B49" />
                          </linearGradient>
                          <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_2_31036" x1="-2.80027" x2="40.5391" y1="1.82095" y2="35.2299">
                            <stop stopColor="#ECF7B8" />
                            <stop offset="0.685" stopColor="#5BD432" />
                            <stop offset="1" stopColor="#30380C" />
                          </linearGradient>
                          <clipPath id="clip0_2_31036">
                            <rect fill="white" height="35.0002" width="213.47" />
                          </clipPath>
                        </defs>
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex items-center justify-center relative self-stretch shrink-0 w-[713.84px]" data-name="Container">
                  <div className="content-stretch flex h-full items-center relative shrink-0" data-name="Nav - Main Menu">
                    <div className="content-stretch flex gap-[15px] h-full items-start relative shrink-0" data-name="List">
                      <div className="content-stretch flex h-full items-center justify-center relative shrink-0" data-name="Item">
                        <BackgroundImage additionalClassNames="bg-[#1e2b1a]">
                          <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[0px] text-center text-white uppercase whitespace-nowrap">
                            <p className="leading-[15.6px] text-[12px]">Home</p>
                          </div>
                        </BackgroundImage>
                      </div>
                      <div className="content-stretch flex h-full items-center justify-center relative shrink-0" data-name="Item">
                        <LinkBackgroundImageAndText text="How It Works" />
                      </div>
                      <div className="h-full relative shrink-0 w-[122.38px]" data-name="Item">
                        <div className="absolute content-stretch flex inset-[0_-0.02px_0_0] items-center justify-center px-[15px]" data-name="Link">
                          <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#d2d7dc] text-[12px] text-center uppercase whitespace-nowrap">
                            <p className="leading-[15.6px]">Community</p>
                          </div>
                          <div className="content-stretch flex flex-col h-[24px] items-start pl-[2.4px] relative shrink-0 w-[18.4px]" data-name="Margin">
                            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[24px]" data-name="Container">
                              <SvgBackgroundImage4 />
                            </div>
                          </div>
                        </div>
                        <div className="absolute h-[24px] right-[30.99px] top-[25.5px] w-[0.01px]" data-name="Button menu - Expand dropdown menu:margin" />
                      </div>
                      <div className="content-stretch flex h-full items-center justify-center relative shrink-0" data-name="Item">
                        <LinkBackgroundImageAndText text="Blog" />
                      </div>
                      <div className="h-full relative shrink-0 w-[88.92px]" data-name="Item">
                        <div className="absolute content-stretch flex inset-[0_-0.47px_0_0] items-center justify-center pl-[15px] pr-[15.01px]" data-name="Link">
                          <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold justify-center leading-[0] mr-[-0.01px] relative shrink-0 text-[#d2d7dc] text-[12px] text-center uppercase whitespace-nowrap">
                            <p className="leading-[15.6px]">About</p>
                          </div>
                          <div className="content-stretch flex flex-col h-[24px] items-start mr-[-0.01px] pl-[2.4px] relative shrink-0 w-[18.4px]" data-name="Margin">
                            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[24px]" data-name="Container">
                              <SvgBackgroundImage4 />
                            </div>
                          </div>
                        </div>
                        <div className="absolute h-[24px] right-[30.99px] top-[25.5px] w-[0.01px]" data-name="Button menu - Expand dropdown menu:margin" />
                      </div>
                      <div className="content-stretch flex h-full items-center justify-center relative shrink-0" data-name="Item">
                        <LinkBackgroundImageAndText text="FAQs" />
                      </div>
                      <div className="content-stretch flex h-full items-center justify-center relative shrink-0" data-name="Item">
                        <LinkBackgroundImageAndText text="Contact" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex items-center justify-end relative self-stretch shrink-0 w-[288.08px]" data-name="Container">
                  <div className="content-stretch flex flex-col items-start px-[10px] relative shrink-0" data-name="Margin">
                    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                        <div className="flex flex-col font-['Manrope:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#39a751] text-[15px] whitespace-nowrap">
                          <p className="leading-[19.5px]">LOG IN</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start pl-[10px] relative shrink-0" data-name="Margin">
                    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
                      <div className="bg-[#39a751] content-stretch flex items-center justify-center min-h-[42px] pb-[12.09px] pt-[10.91px] px-[20px] relative rounded-[7px] shrink-0" data-name="Link - SIGN UP">
                        <div className="flex flex-col font-['Manrope:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white whitespace-nowrap">
                          <p className="leading-[18.2px]">SIGN UP</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
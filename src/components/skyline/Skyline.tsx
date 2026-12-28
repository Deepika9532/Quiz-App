import type { ReactNode } from 'react';
import Svg, { Circle, ClipPath, Defs, G, Path, Rect } from 'react-native-svg';

import { colors } from '../../theme/theme';

const { gold, red, white, navy, navyDeep, navyLight } = colors;
const shade = '#D5DDEB';
const darkRed = '#7C1325';

/** Outline of an onion dome standing on `base`, `w` wide and `h` high. */
const domePath = (x: number, base: number, w: number, h: number) => {
  const p = (dx: number, dy: number) => `${x + dx * w} ${base - dy * h}`;
  return (
    `M${p(-0.3, 0)}C${p(-0.62, 0.2)} ${p(-0.54, 0.48)} ${p(-0.2, 0.66)}` +
    `C${p(-0.07, 0.74)} ${p(-0.02, 0.86)} ${p(0, 1)}` +
    `C${p(0.02, 0.86)} ${p(0.07, 0.74)} ${p(0.2, 0.66)}` +
    `C${p(0.54, 0.48)} ${p(0.62, 0.2)} ${p(0.3, 0)}Z`
  );
};

type DomeProps = {
  id: string;
  x: number;
  base: number;
  w: number;
  h: number;
  color: string;
  stripe?: string;
};

function Dome({ id, x, base, w, h, color, stripe }: DomeProps) {
  const d = domePath(x, base, w, h);
  let stripes: ReactNode = null;

  if (stripe) {
    const band = w / 5;
    stripes = (
      <>
        <Defs>
          <ClipPath id={id}>
            <Path d={d} />
          </ClipPath>
        </Defs>
        <G clipPath={`url(#${id})`}>
          {[-3, -1, 1, 3].map((n) => (
            <Path
              key={n}
              d={`M${x + (n - 1) * band} ${base}l${w * 0.9} ${-h}h${band}l${-w * 0.9} ${h}z`}
              fill={stripe}
            />
          ))}
        </G>
      </>
    );
  }

  return (
    <G>
      <Path d={d} fill={color} />
      {stripes}
      <Path d={`M${x} ${base - h + 1}v-9`} stroke={gold} strokeWidth={1.6} />
      <Circle cx={x} cy={base - h - 8} r={1.8} fill={gold} />
    </G>
  );
}

type TowerProps = { x: number; top: number; w: number; color: string; window?: string };

/** A round tower with a gold band and an arched window. */
function Tower({ x, top, w, color, window = navy }: TowerProps) {
  return (
    <G>
      <Rect x={x - w / 2} y={top} width={w} height={150 - top} fill={color} />
      <Rect x={x - w / 2 - 1.5} y={top} width={w + 3} height={3.5} fill={gold} />
      <Path
        d={`M${x - w * 0.14} ${top + 24}v-9a${w * 0.14} ${w * 0.14} 0 0 1 ${w * 0.28} 0v9z`}
        fill={window}
      />
    </G>
  );
}

const birches = [
  [22, 104], [40, 112], [54, 106], [352, 108], [370, 102], [386, 111],
];

const stars = [
  [28, 26], [70, 44], [112, 16], [150, 34], [262, 20], [300, 40], [342, 14], [378, 46],
];

/**
 * An invented winter scene: a many-domed cathedral, a brick fortress tower,
 * birches and hills. It is not a drawing of one particular building.
 */
export function Skyline() {
  return (
    <Svg
      width="100%"
      height="100%"
      viewBox="0 0 400 160"
      // The hills reach past the view box, so wide screens show more landscape.
      preserveAspectRatio="xMidYMax meet"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {stars.map(([x, y]) => (
        <Circle key={x} cx={x} cy={y} r={1.3} fill={gold} />
      ))}

      <Path d="M-400 124Q-120 84 20 112T170 104T320 98T470 112T800 104V160H-400Z" fill={navyLight} />

      {birches.map(([x, top]) => (
        <G key={x}>
          <Path d={`M${x} ${top - 12}q13 20 5 34h-10q-8-14 5-34z`} fill={shade} opacity={0.55} />
          <Path d={`M${x} 152v${top - 152}`} stroke={white} strokeWidth={2.2} />
          <Path
            d={`M${x - 1} ${top + 14}h2M${x - 1} ${top + 24}h1.4M${x} ${top + 33}h1`}
            stroke={navyDeep}
            strokeWidth={1.4}
          />
        </G>
      ))}

      {/* Fortress wall and tower */}
      <Path
        d="M258 150v-26h6v5h6v-5h6v5h6v-5h6v5h6v-5h6v5h6v-5h6v5h6v-5h6v5h6v-5h6v26z"
        fill={darkRed}
      />
      <Rect x={294} y={84} width={26} height={66} fill={red} />
      <Rect x={291} y={82} width={32} height={4} fill={white} />
      <Circle cx={307} cy={98} r={7} fill={navyDeep} stroke={gold} strokeWidth={1.8} />
      <Path d="M307 98v-4.5M307 98l3 2" stroke={gold} strokeWidth={1.3} />
      <Rect x={298} y={66} width={18} height={16} fill={red} />
      <Path d="M302 82v-7a2 2 0 0 1 4 0v7zM308 82v-7a2 2 0 0 1 4 0v7z" fill={navyDeep} />
      <Path d="M296 66l11-30 11 30z" fill="#2E6B57" />
      <Path d="M307 37v-9" stroke={gold} strokeWidth={1.8} />
      <Circle cx={307} cy={27} r={2.2} fill={gold} />

      {/* Cathedral, from the back to the front */}
      <Tower x={150} top={84} w={20} color={shade} />
      <Dome id="d1" x={150} base={84} w={25} h={31} color={navyLight} stripe={white} />
      <Tower x={226} top={84} w={20} color={shade} />
      <Dome id="d2" x={226} base={84} w={25} h={31} color="#2E6B57" stripe={gold} />
      <Tower x={188} top={66} w={28} color={white} window={red} />
      <Dome id="d3" x={188} base={66} w={35} h={42} color={gold} />
      <Tower x={126} top={104} w={22} color={red} />
      <Dome id="d4" x={126} base={104} w={27} h={32} color={gold} />
      <Tower x={250} top={104} w={22} color={red} />
      <Dome id="d5" x={250} base={104} w={27} h={32} color={white} stripe={red} />
      <Tower x={166} top={100} w={22} color={white} />
      <Dome id="d6" x={166} base={100} w={27} h={33} color={red} stripe={white} />
      <Tower x={210} top={100} w={22} color={white} />
      <Dome id="d7" x={210} base={100} w={27} h={33} color="#3E6FB0" stripe={gold} />
      <Rect x={150} y={128} width={76} height={24} fill={red} />
      <Path d="M180 152v-11a8 8 0 0 1 16 0v11z" fill={navyDeep} stroke={gold} strokeWidth={1.6} />
      <Path
        d="M157 146v-7a4 4 0 0 1 8 0v7zM211 146v-7a4 4 0 0 1 8 0v7z"
        fill={white}
      />

      <Path d="M-400 148Q-100 138 60 146T260 144T460 146T800 142V161H-400Z" fill={white} />
    </Svg>
  );
}

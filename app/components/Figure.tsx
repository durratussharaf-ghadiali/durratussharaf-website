import type { CSSProperties } from "react";
import type { AreaId } from "../content";

// A jointed figure seen from the side. Every angle is in degrees; the browser
// animates between poses, so changing `pose` makes the figure move.
type Leg = { hip: number; knee: number; foot?: number };
type Arm = { shoulder: number; elbow: number };
type Pose = { torso: number; head: number; near: Leg; far: Leg; nearArm: Arm; farArm: Arm };

export const poses: Record<AreaId, Pose> = {
  back: {
    torso: 58, head: -18,
    near: { hip: -6, knee: 12 }, far: { hip: 4, knee: 6 },
    nearArm: { shoulder: -66, elbow: -8 }, farArm: { shoulder: -78, elbow: -8 },
  },
  shoulder: {
    torso: -2, head: -6,
    near: { hip: -5, knee: 2 }, far: { hip: 7, knee: 3 },
    nearArm: { shoulder: -168, elbow: -6 }, farArm: { shoulder: 12, elbow: -18 },
  },
  thigh: {
    torso: 12, head: 0,
    near: { hip: -72, knee: 6, foot: -72 }, far: { hip: 5, knee: 6 },
    nearArm: { shoulder: -84, elbow: -6 }, farArm: { shoulder: -70, elbow: -6 },
  },
  knee: {
    torso: 4, head: 0,
    near: { hip: -78, knee: 78 }, far: { hip: 22, knee: 60, foot: 34 },
    nearArm: { shoulder: 22, elbow: -62 }, farArm: { shoulder: -34, elbow: -60 },
  },
  pelvis: {
    torso: 30, head: -18,
    near: { hip: -76, knee: 92 }, far: { hip: -68, knee: 86 },
    nearArm: { shoulder: -114, elbow: -4 }, farArm: { shoulder: -124, elbow: -4 },
  },
  pain: {
    torso: 5, head: 0,
    near: { hip: -26, knee: 8, foot: -14 }, far: { hip: 16, knee: 26, foot: 32 },
    nearArm: { shoulder: 28, elbow: -22 }, farArm: { shoulder: -34, elbow: -30 },
  },
};

const THIGH = 108;
const SHIN = 104;
const rad = (deg: number) => (deg * Math.PI) / 180;
const reach = (l: Leg) =>
  THIGH * Math.cos(rad(l.hip)) + SHIN * Math.cos(rad(l.hip + l.knee));

const move = (x: number, y: number, deg = 0): CSSProperties => ({
  transform: `translate(${x}px, ${y}px) rotate(${deg}deg)`,
});

function Joint({ on }: { on?: boolean }) {
  return (
    <g className={on ? "joint joint-on" : "joint"}>
      <circle className="joint-ring" r="22" />
      <circle className="joint-dot" r="6" />
    </g>
  );
}

function LegShape({ leg, far, active }: { leg: Leg; far?: boolean; active?: AreaId }) {
  return (
    <g className={far ? "limb limb-far" : "limb"} style={move(0, 0, leg.hip)}>
      <line className="bone bone-thigh" x2="0" y2={THIGH} />
      {!far && (
        <g style={move(0, THIGH / 2)}>
          <Joint on={active === "thigh"} />
        </g>
      )}
      <g className="limb" style={move(0, THIGH, leg.knee)}>
        <line className="bone bone-shin" x2="0" y2={SHIN} />
        <g className="limb" style={move(0, SHIN, -(leg.hip + leg.knee) + (leg.foot ?? 0))}>
          <line className="bone bone-foot" x2="30" y2="3" />
        </g>
        {!far && <Joint on={active === "knee"} />}
      </g>
    </g>
  );
}

function ArmShape({ arm, far, active }: { arm: Arm; far?: boolean; active?: AreaId }) {
  return (
    <g className={far ? "limb limb-far" : "limb"} style={move(0, -112, arm.shoulder)}>
      <line className="bone bone-arm" x2="0" y2="68" />
      <g className="limb" style={move(0, 68, arm.elbow)}>
        <line className="bone bone-forearm" x2="0" y2="62" />
      </g>
      {!far && <Joint on={active === "shoulder"} />}
    </g>
  );
}

export default function Figure({
  area,
  highlight = true,
  className,
}: {
  area: AreaId;
  highlight?: boolean;
  className?: string;
}) {
  const p = poses[area];
  const active = highlight ? area : undefined;
  const floor = 520;
  const hipY = floor - Math.max(reach(p.near), reach(p.far));

  return (
    <svg className={`figure ${className ?? ""}`} viewBox="0 0 400 560" aria-hidden="true">
      <line className="figure-floor" x1="40" x2="360" y1="536" y2="536" />
      <g className="limb" style={move(190, hipY)}>
        <LegShape leg={p.far} far />
        <g className="limb" style={move(0, 0, p.torso)}>
          <ArmShape arm={p.farArm} far />
        </g>
        <LegShape leg={p.near} active={active} />
        <g className="limb" style={move(0, 0, p.torso)}>
          <line className="bone bone-torso" x2="0" y2="-108" />
          <g className="limb" style={move(0, -124, p.head)}>
            <circle className="figure-head" cx="5" cy="-42" r="27" />
          </g>
          <g style={move(0, -48)}>
            <Joint on={active === "back" || active === "pain"} />
          </g>
          <ArmShape arm={p.nearArm} active={active} />
        </g>
        <Joint on={active === "pelvis"} />
      </g>
    </svg>
  );
}

import { useState } from "react";
import {
  CalcLayout,
  FieldGroup,
  NumberField,
  SelectField,
  useCalcFields,
  type FieldSpec,
} from "@/components/CalcUI";
import {
  CALCULATOR_BY_SLUG,
  CLADDING_DEFAULTS,
  GLASS_DEFAULTS,
  GLASS_THICKNESSES,
  GLAZING_DEFAULTS,
  INTERLAYERS,
  MAKE_UPS,
  calcCladding,
  calcGlass,
  calcGlazing,
  fmt,
  glassLayers,
  type CladdingInput,
  type GlazingInput,
  type MakeUp,
} from "@/lib/calculators";
import { SITE_URL } from "@/lib/seo";

const GOLD = "#C6A15B";
const LINE = "rgba(243,238,227,0.35)";

const contextHeader = (slug: string, name: string) =>
  `--- ${name} (${SITE_URL}/calculators/${slug}) ---`;

// ---------------------------------------------------------------------------
// 1. Facade glazing

const GLAZING_FIELDS: FieldSpec<keyof GlazingInput>[] = [
  { key: "width", label: "Elevation width", unit: "m", min: 0, above: true, step: 0.1 },
  { key: "floors", label: "Number of floors", min: 1, max: 200, integer: true, step: 1 },
  { key: "floorHeight", label: "Floor-to-floor height", unit: "m", min: 0, above: true, max: 20, step: 0.05 },
  {
    key: "module",
    label: "Module width",
    unit: "m",
    min: 0.1,
    step: 0.05,
    hint: "Mullion spacing, centre to centre.",
  },
  {
    key: "visionHeight",
    label: "Vision glass height",
    unit: "m",
    min: 0,
    above: true,
    step: 0.05,
    hint: "Per floor. Equal to the floor height for full-height glass.",
  },
  {
    key: "spares",
    label: "Spares",
    unit: "%",
    min: 0,
    max: 100,
    step: 1,
    hint: "Extra panes for breakage and attic stock. The real figure is agreed per project.",
  },
  {
    key: "wwrLimit",
    label: "Reference window-to-wall ratio",
    unit: "%",
    min: 0,
    max: 100,
    step: 1,
    hint: "A limit to check against, from the energy code and compliance route that apply. ECBC 2017's prescriptive route uses 40%. Enter 0 to switch the check off.",
  },
];
const GLAZING_MAIN = GLAZING_FIELDS.slice(0, 5);
const GLAZING_ASSUMED = GLAZING_FIELDS.slice(5);

function GlazingFigure({ i, r }: { i: GlazingInput; r: ReturnType<typeof calcGlazing> }) {
  const H = i.floors * i.floorHeight;
  const drawBays = r.baysPerFloor <= 240;
  const bays: number[] = [];
  if (drawBays) for (let b = 1; b < r.baysPerFloor; b++) bays.push(b * i.module);
  return (
    <svg
      viewBox={`0 0 ${i.width} ${H}`}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
      className="mx-auto block h-48 w-full"
    >
      <rect x="0" y="0" width={i.width} height={H} fill="rgba(243,238,227,0.06)" />
      {Array.from({ length: i.floors }, (_, f) => (
        <rect
          key={f}
          x="0"
          y={f * i.floorHeight}
          width={i.width}
          height={r.vision}
          fill="rgba(198,161,91,0.28)"
        />
      ))}
      {bays.map((x) => (
        <line key={x} x1={x} x2={x} y1="0" y2={H} stroke={LINE} strokeWidth="1" vectorEffect="non-scaling-stroke" />
      ))}
      {Array.from({ length: i.floors + 1 }, (_, f) => (
        <line
          key={f}
          x1="0"
          x2={i.width}
          y1={f * i.floorHeight}
          y2={f * i.floorHeight}
          stroke={GOLD}
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      ))}
      <rect x="0" y="0" width={i.width} height={H} fill="none" stroke={GOLD} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function GlazingCalculator() {
  const meta = CALCULATOR_BY_SLUG["facade-glazing"];
  const f = useCalcFields(GLAZING_DEFAULTS, GLAZING_FIELDS);
  const i = f.values;
  const r = calcGlazing(i);

  const paneSize = `${fmt(i.module, 2)} × ${fmt(r.vision, 2)} m`;
  const oddSize = r.oddBay ? `${fmt(r.oddBay, 2)} × ${fmt(r.vision, 2)} m` : "";

  const warnings: string[] = [];
  if (r.visionCapped)
    warnings.push(`The vision height is more than the floor height, so it is taken as ${fmt(r.vision, 2)} m.`);
  if (r.overLimit)
    warnings.push(
      `At ${fmt(r.wwr, 1)}%, the vision glass is above the ${fmt(i.wwrLimit)}% reference you set. Glass performance, shading or the compliance route may need attention: the facade consultant confirms what applies.`
    );

  const rows = [
    { label: "Vision glass area", value: `${fmt(r.visionArea, 1)} m²` },
    {
      label: "Spandrel area",
      value: `${fmt(r.spandrelArea, 1)} m²`,
      sub: r.hasSpandrel ? `${fmt(r.spandrelH, 2)} m per floor` : "Full-height glass",
    },
    { label: "Gross elevation area", value: `${fmt(r.grossArea, 1)} m²` },
    {
      label: "Vision panes",
      value: `${fmt(r.panesToOrder)} to order`,
      sub: `${fmt(r.panes)} net + ${fmt(i.spares)}% spares`,
    },
    {
      label: "Pane size",
      value: paneSize,
      sub: r.oddBay ? `${fmt(r.fullBays)} per floor, plus 1 odd pane of ${oddSize}` : `${fmt(r.baysPerFloor)} per floor`,
    },
    ...(r.hasSpandrel
      ? [
          {
            label: "Spandrel panels",
            value: `${fmt(r.spandrelsToOrder)} to order`,
            sub: `${fmt(i.module, 2)} × ${fmt(r.spandrelH, 2)} m, ${fmt(r.spandrels)} net`,
          },
        ]
      : []),
    { label: "Glass edge length", value: `${fmt(r.edgeLength)} m`, sub: "Pane perimeters, net panes" },
  ];

  const method = [
    {
      label: "Bays per floor",
      formula: r.oddBay
        ? `${fmt(i.width, 2)} m ÷ ${fmt(i.module, 2)} m = ${fmt(r.fullBays)} full bays, plus one odd bay of ${fmt(r.oddBay, 2)} m = ${fmt(r.baysPerFloor)}`
        : `${fmt(i.width, 2)} m ÷ ${fmt(i.module, 2)} m = ${fmt(r.baysPerFloor)} bays`,
    },
    {
      label: "Gross elevation area",
      formula: `${fmt(i.width, 2)} m × ${fmt(i.floorHeight, 2)} m × ${fmt(i.floors)} floors = ${fmt(r.grossArea, 1)} m²`,
    },
    {
      label: "Vision glass area",
      formula: `${fmt(i.width, 2)} m × ${fmt(r.vision, 2)} m × ${fmt(i.floors)} floors = ${fmt(r.visionArea, 1)} m²`,
    },
    {
      label: "Spandrel area",
      formula: `${fmt(r.grossArea, 1)} − ${fmt(r.visionArea, 1)} = ${fmt(r.spandrelArea, 1)} m²`,
    },
    {
      label: "Window-to-wall ratio",
      formula: `${fmt(r.visionArea, 1)} ÷ ${fmt(r.grossArea, 1)} = ${fmt(r.wwr, 1)}%`,
    },
    {
      label: "Panes to order",
      formula: `${fmt(r.baysPerFloor)} × ${fmt(i.floors)} = ${fmt(r.panes)} net; × ${fmt(1 + i.spares / 100, 2)}, rounded up = ${fmt(r.panesToOrder)}`,
    },
    {
      label: "Glass edge length",
      formula: `2 × (${fmt(i.module, 2)} + ${fmt(r.vision, 2)}) = ${fmt(r.edgePerPane, 2)} m per standard pane, over every net pane = ${fmt(r.edgeLength)} m`,
    },
  ];

  const context = [
    contextHeader(meta.slug, meta.name),
    `Inputs: elevation ${fmt(i.width, 2)} m wide, ${fmt(i.floors)} floors at ${fmt(i.floorHeight, 2)} m, module ${fmt(i.module, 2)} m, vision height ${fmt(r.vision, 2)} m, spares ${fmt(i.spares)}%.`,
    `Results: vision ${fmt(r.visionArea, 1)} m², spandrel ${fmt(r.spandrelArea, 1)} m², WWR ${fmt(r.wwr, 1)}%, ${fmt(r.panesToOrder)} panes to order (${paneSize}${oddSize ? `, odd ${oddSize}` : ""}), glass edge ${fmt(r.edgeLength)} m.`,
  ].join("\n");

  const field = (s: FieldSpec<keyof GlazingInput>) => (
    <NumberField
      key={s.key}
      id={`glz-${s.key}`}
      spec={s}
      value={f.raw[s.key]}
      error={f.errors[s.key]}
      onChange={(v) => f.set(s.key, v)}
    />
  );

  return (
    <CalcLayout
      meta={meta}
      valid={f.valid}
      inputs={
        <>
          <FieldGroup title="The elevation">{GLAZING_MAIN.map(field)}</FieldGroup>
          <FieldGroup title="Assumptions" note="Edit these to match your project.">
            {GLAZING_ASSUMED.map(field)}
          </FieldGroup>
        </>
      }
      figure={<GlazingFigure i={i} r={r} />}
      headline={{ label: "Window-to-wall ratio", value: fmt(r.wwr, 1), unit: "%" }}
      rows={rows}
      warning={warnings.join(" ") || undefined}
      method={method}
      context={context}
      onReset={f.reset}
    />
  );
}

// ---------------------------------------------------------------------------
// 2. Glass weight

type GlassNumbers = {
  width: number;
  height: number;
  quantity: number;
  g1: number;
  g2: number;
  g3: number;
  interlayer: number;
  glassDensity: number;
  interlayerDensity: number;
};
const { makeUp: DEFAULT_MAKE_UP, ...GLASS_NUMBER_DEFAULTS } = GLASS_DEFAULTS;

const GLASS_FIELDS: FieldSpec<keyof GlassNumbers>[] = [
  { key: "width", label: "Pane width", unit: "mm", min: 0, above: true, max: 20000, step: 10 },
  { key: "height", label: "Pane height", unit: "mm", min: 0, above: true, max: 20000, step: 10 },
  { key: "quantity", label: "Number of panes", min: 1, max: 100000, integer: true, step: 1 },
  { key: "g1", label: "Glass", unit: "mm", min: 0, above: true },
  { key: "g2", label: "Glass", unit: "mm", min: 0, above: true },
  { key: "g3", label: "Glass", unit: "mm", min: 0, above: true },
  { key: "interlayer", label: "Interlayer", unit: "mm", min: 0, above: true },
  {
    key: "glassDensity",
    label: "Glass density",
    unit: "kg/m³",
    min: 0,
    above: true,
    step: 10,
    hint: "Soda-lime glass is about 2,500 kg/m³: 2.5 kg/m² for every millimetre.",
  },
  {
    key: "interlayerDensity",
    label: "Interlayer density",
    unit: "kg/m³",
    min: 0,
    above: true,
    step: 10,
    hint: "About 1,070 kg/m³ for PVB. Check the data sheet for other interlayers.",
  },
];
const GLASS_SIZE = GLASS_FIELDS.slice(0, 3);
const GLASS_ASSUMED = GLASS_FIELDS.slice(7);

function GlassFigure({ makeUp, v }: { makeUp: MakeUp; v: GlassNumbers }) {
  // A horizontal section through the make-up, outside on the left. Thickness to scale;
  // the cavity is drawn at a fixed width because its depth does not change the weight.
  const S = 5; // px per mm
  const CAVITY = 48;
  const layers = glassLayers(makeUp);
  let x = 0;
  const parts: { x: number; w: number; kind: "glass" | "interlayer" | "cavity"; label: string }[] = [];
  layers.forEach((l, idx) => {
    const t = v[l.key];
    if (makeUp.startsWith("dgu") && idx === 1) {
      parts.push({ x, w: CAVITY, kind: "cavity", label: "cavity" });
      x += CAVITY;
    }
    const w = Math.max(t * S, 3);
    parts.push({ x, w, kind: l.key === "interlayer" ? "interlayer" : "glass", label: fmt(t, t % 1 ? 2 : 0) });
    x += w;
  });
  const total = x;
  return (
    <svg viewBox={`-20 0 ${total + 40} 130`} aria-hidden className="mx-auto block h-36 w-full max-w-sm">
      <text x="-14" y="64" fontSize="9" fill="rgba(243,238,227,0.45)" transform="rotate(-90 -14 64)" textAnchor="middle">
        OUTSIDE
      </text>
      {parts.map((p, k) =>
        p.kind === "cavity" ? (
          <g key={k}>
            <line x1={p.x + 4} x2={p.x + p.w - 4} y1="54" y2="54" stroke="rgba(243,238,227,0.25)" strokeDasharray="2 3" />
            <text x={p.x + p.w / 2} y="112" fontSize="9" fill="rgba(243,238,227,0.45)" textAnchor="middle">
              {p.label}
            </text>
          </g>
        ) : (
          <g key={k}>
            <rect
              x={p.x}
              y="8"
              width={p.w}
              height="92"
              fill={p.kind === "glass" ? "rgba(198,161,91,0.35)" : "rgba(243,238,227,0.75)"}
              stroke={p.kind === "glass" ? GOLD : "none"}
              strokeWidth="1"
            />
            <text x={p.x + p.w / 2} y="112" fontSize="9" fill="rgba(243,238,227,0.7)" textAnchor="middle">
              {p.label}
            </text>
          </g>
        )
      )}
      <text x={total + 14} y="64" fontSize="9" fill="rgba(243,238,227,0.45)" transform={`rotate(90 ${total + 14} 64)`} textAnchor="middle">
        INSIDE
      </text>
    </svg>
  );
}

export function GlassWeightCalculator() {
  const meta = CALCULATOR_BY_SLUG["glass-weight"];
  const [makeUp, setMakeUp] = useState<MakeUp>(DEFAULT_MAKE_UP);
  const f = useCalcFields(GLASS_NUMBER_DEFAULTS, GLASS_FIELDS);
  const v = f.values;
  const r = calcGlass({ ...v, makeUp });
  const layers = glassLayers(makeUp);
  const mu = MAKE_UPS.find((m) => m.id === makeUp)!;

  const t = (n: number) => fmt(n, n % 1 ? 2 : 0);
  const buildUp = (() => {
    switch (makeUp) {
      case "single":
        return `${t(v.g1)} mm`;
      case "laminated":
        return `${t(v.g1)} + ${t(v.interlayer)} + ${t(v.g2)} mm`;
      case "dgu":
        return `${t(v.g1)} | cavity | ${t(v.g2)} mm`;
      case "dgu-lam":
        return `${t(v.g1)} | cavity | ${t(v.g2)} + ${t(v.interlayer)} + ${t(v.g3)} mm`;
    }
  })();
  const kg = (n: number) => (n >= 1000 ? `${fmt(n / 1000, 2)} t` : `${fmt(n, 1)} kg`);

  const rows = [
    { label: "Make-up", value: mu.label, sub: buildUp },
    { label: "Weight per m²", value: `${fmt(r.perM2, 1)} kg/m²` },
    { label: "Pane area", value: `${fmt(r.area, 2)} m²` },
    { label: `Batch of ${fmt(v.quantity)}`, value: kg(r.total), sub: `${fmt(r.totalArea, 1)} m² of panes` },
    {
      label: "Total thickness",
      value: `${t(r.glassMm + r.interlayerMm)} mm`,
      sub: makeUp.startsWith("dgu") ? "Glass and interlayer, plus the cavity" : undefined,
    },
  ];

  const glassKeys = layers.filter((l) => l.key !== "interlayer").map((l) => t(v[l.key]));
  const method = [
    {
      label: "Glass per m²",
      formula: `(${glassKeys.join(" + ")}) mm × ${fmt(v.glassDensity)} kg/m³ ÷ 1,000 = ${fmt(r.glassPerM2, 2)} kg/m²`,
    },
    ...(r.interlayerMm
      ? [
          {
            label: "Interlayer per m²",
            formula: `${t(r.interlayerMm)} mm × ${fmt(v.interlayerDensity)} kg/m³ ÷ 1,000 = ${fmt(r.interlayerPerM2, 2)} kg/m²`,
          },
        ]
      : []),
    {
      label: "Pane area",
      formula: `${fmt(v.width)} × ${fmt(v.height)} mm = ${fmt(r.area, 3)} m²`,
    },
    {
      label: "Weight per pane",
      formula: `${fmt(r.perM2, 2)} kg/m² × ${fmt(r.area, 3)} m² = ${fmt(r.perPane, 1)} kg`,
    },
    {
      label: "Batch weight",
      formula: `${fmt(r.perPane, 1)} kg × ${fmt(v.quantity)} panes = ${fmt(r.total, 1)} kg`,
    },
  ];

  const context = [
    contextHeader(meta.slug, meta.name),
    `Inputs: ${mu.label}, ${buildUp}; pane ${fmt(v.width)} × ${fmt(v.height)} mm; ${fmt(v.quantity)} panes.`,
    `Results: ${fmt(r.perM2, 1)} kg/m², ${fmt(r.perPane, 1)} kg per pane, ${kg(r.total)} for the batch.`,
  ].join("\n");

  const numberField = (s: FieldSpec<keyof GlassNumbers>) => (
    <NumberField
      key={s.key}
      id={`gls-${s.key}`}
      spec={s}
      value={f.raw[s.key]}
      error={f.errors[s.key]}
      onChange={(val) => f.set(s.key, val)}
    />
  );

  return (
    <CalcLayout
      meta={meta}
      valid={f.valid}
      inputs={
        <>
          <FieldGroup title="The glass">
            <div className="sm:col-span-2">
              <SelectField
                id="gls-makeup"
                label="Make-up"
                value={makeUp}
                onChange={(val) => setMakeUp(val as MakeUp)}
                options={MAKE_UPS.map((m) => ({ value: m.id, label: m.label }))}
                hint={`${mu.label}: ${mu.layers}.`}
              />
            </div>
            {layers.map((l) => (
              <SelectField
                key={l.key}
                id={`gls-${l.key}`}
                label={`${l.label} (mm)`}
                value={f.raw[l.key]}
                onChange={(val) => f.set(l.key, val)}
                options={(l.key === "interlayer" ? INTERLAYERS : GLASS_THICKNESSES).map((n) => ({
                  value: String(n),
                  label: `${n} mm`,
                }))}
              />
            ))}
          </FieldGroup>
          <FieldGroup title="Pane size">{GLASS_SIZE.map(numberField)}</FieldGroup>
          <FieldGroup title="Assumptions" note="Edit these to match your supplier's data.">
            {GLASS_ASSUMED.map(numberField)}
          </FieldGroup>
        </>
      }
      figure={<GlassFigure makeUp={makeUp} v={v} />}
      headline={{ label: "Weight per pane", value: fmt(r.perPane, 1), unit: "kg" }}
      rows={rows}
      method={method}
      context={context}
      onReset={() => {
        f.reset();
        setMakeUp(DEFAULT_MAKE_UP);
      }}
    />
  );
}

// ---------------------------------------------------------------------------
// 3. Cladding panels

const CLADDING_FIELDS: FieldSpec<keyof CladdingInput>[] = [
  { key: "wallWidth", label: "Wall width", unit: "m", min: 0, above: true, step: 0.1 },
  { key: "wallHeight", label: "Wall height", unit: "m", min: 0, above: true, step: 0.1 },
  {
    key: "openings",
    label: "Openings to deduct",
    unit: "m²",
    min: 0,
    step: 0.5,
    hint: "Windows, doors and any area that will not be clad.",
  },
  { key: "joint", label: "Joint width", unit: "mm", min: 0, max: 100, step: 1, hint: "The gap between panels." },
  { key: "panelWidth", label: "Panel width", unit: "mm", min: 0, above: true, step: 10, hint: "Face size, as seen." },
  { key: "panelHeight", label: "Panel height", unit: "mm", min: 0, above: true, step: 10, hint: "Face size, as seen." },
  {
    key: "sheetWidth",
    label: "Sheet width",
    unit: "mm",
    min: 0,
    above: true,
    step: 10,
    hint: "1,220 × 2,440 mm is a common composite panel sheet. Use the sizes your supplier offers.",
  },
  { key: "sheetLength", label: "Sheet length", unit: "mm", min: 0, above: true, step: 10 },
  {
    key: "fold",
    label: "Folded return per edge",
    unit: "mm",
    min: 0,
    max: 200,
    step: 1,
    hint: "For cassette and tray panels; the depth comes from the panel design. 0 for flat panels.",
  },
  {
    key: "spares",
    label: "Spares",
    unit: "%",
    min: 0,
    max: 100,
    step: 1,
    hint: "Extra panels for damage and replacement. Agreed per project.",
  },
];
const CLADDING_MAIN = CLADDING_FIELDS.slice(0, 6);
const CLADDING_ASSUMED = CLADDING_FIELDS.slice(6);

function WallFigure({ i, r }: { i: CladdingInput; r: ReturnType<typeof calcCladding> }) {
  // The wall to scale (mm), with the panel grid at its pitch from the bottom-left corner and the
  // openings drawn as ONE centred block of the same area. Schematic: the count itself is by area.
  const W = i.wallWidth * 1000;
  const H = i.wallHeight * 1000;
  const cols = Math.ceil((W + i.joint) / r.pitchW - 1e-9);
  const rows = Math.ceil((H + i.joint) / r.pitchH - 1e-9);
  const xs: number[] = [];
  const ys: number[] = [];
  // Beyond ~120 lines a direction just reads as a solid tint, so the grid is left out.
  if (cols <= 120) for (let c = 1; c < cols; c++) xs.push(c * r.pitchW - i.joint / 2);
  if (rows <= 120) for (let k = 1; k < rows; k++) ys.push(H - (k * r.pitchH - i.joint / 2));
  const openArea = Math.min(i.openings, r.grossArea) * 1e6;
  let ow = Math.sqrt(openArea * (W / H));
  let oh = ow > 0 ? openArea / ow : 0;
  ow = Math.min(ow, W);
  oh = Math.min(oh, H);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" aria-hidden className="mx-auto block h-36 w-full">
      <rect x="0" y="0" width={W} height={H} fill="rgba(198,161,91,0.22)" />
      {xs.map((x) => (
        <line key={`x${x}`} x1={x} x2={x} y1="0" y2={H} stroke={GOLD} strokeOpacity="0.7" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      ))}
      {ys.map((y) => (
        <line key={`y${y}`} x1="0" x2={W} y1={y} y2={y} stroke={GOLD} strokeOpacity="0.7" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      ))}
      {openArea > 0 && (
        <rect
          x={(W - ow) / 2}
          y={(H - oh) / 2}
          width={ow}
          height={oh}
          fill="#181510"
          stroke={LINE}
          strokeWidth="1"
          strokeDasharray="4 4"
          vectorEffect="non-scaling-stroke"
        />
      )}
      <rect x="0" y="0" width={W} height={H} fill="none" stroke={GOLD} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Both drawings follow the inputs: the wall (size, openings, panel grid) and one sheet (nesting). */
function CladdingFigure({ i, r }: { i: CladdingInput; r: ReturnType<typeof calcCladding> }) {
  const caption = "mt-2 text-center text-[0.68rem] leading-snug text-cream/45";
  return (
    <div className="grid grid-cols-[1.5fr_1fr] items-end gap-5">
      <figure>
        <WallFigure i={i} r={r} />
        <figcaption className={caption}>
          Wall {fmt(i.wallWidth, 1)} × {fmt(i.wallHeight, 1)} m · {fmt(r.panels)} panels
          {i.openings > 0 && <span className="block">Openings shown as one block</span>}
        </figcaption>
      </figure>
      <figure>
        {r.perSheet > 0 ? (
          <SheetFigure i={i} r={r} />
        ) : (
          <div className="flex h-20 items-center justify-center rounded border border-dashed border-gold/40 px-2 text-center text-[0.68rem] text-gold-soft">
            Blank does not fit
          </div>
        )}
        <figcaption className={caption}>
          One sheet · {r.perSheet > 0 ? `${fmt(r.perSheet)} blank${r.perSheet === 1 ? "" : "s"}` : "no blanks"}
        </figcaption>
      </figure>
    </div>
  );
}

function SheetFigure({ i, r }: { i: CladdingInput; r: ReturnType<typeof calcCladding> }) {
  // The sheet drawn landscape (length across). Blanks are laid in whichever orientation fits more.
  const L = i.sheetLength;
  const W = i.sheetWidth;
  const fitA = Math.floor(W / r.blankW + 1e-9) * Math.floor(L / r.blankH + 1e-9);
  const alongL = fitA >= r.perSheet ? r.blankH : r.blankW; // blank dimension along the length
  const alongW = fitA >= r.perSheet ? r.blankW : r.blankH;
  const faceL = alongL - 2 * i.fold;
  const faceW = alongW - 2 * i.fold;
  const cols = Math.floor(L / alongL + 1e-9);
  const rowsN = Math.floor(W / alongW + 1e-9);
  const cells: { x: number; y: number }[] = [];
  if (cols * rowsN <= 400)
    for (let c = 0; c < cols; c++) for (let rr = 0; rr < rowsN; rr++) cells.push({ x: c * alongL, y: rr * alongW });
  return (
    <svg viewBox={`0 0 ${L} ${W}`} preserveAspectRatio="xMidYMid meet" aria-hidden className="mx-auto block h-20 w-full">
      <rect x="0" y="0" width={L} height={W} fill="rgba(243,238,227,0.06)" stroke={LINE} strokeWidth="1" vectorEffect="non-scaling-stroke" />
      {cells.map((c) => (
        <g key={`${c.x}-${c.y}`}>
          <rect x={c.x} y={c.y} width={alongL} height={alongW} fill="rgba(198,161,91,0.22)" stroke={GOLD} strokeWidth="1" vectorEffect="non-scaling-stroke" />
          {i.fold > 0 && faceL > 0 && faceW > 0 && (
            <rect
              x={c.x + i.fold}
              y={c.y + i.fold}
              width={faceL}
              height={faceW}
              fill="none"
              stroke={GOLD}
              strokeWidth="1"
              strokeDasharray="4 4"
              vectorEffect="non-scaling-stroke"
            />
          )}
        </g>
      ))}
    </svg>
  );
}

export function CladdingCalculator() {
  const meta = CALCULATOR_BY_SLUG["cladding-panels"];
  const f = useCalcFields(CLADDING_DEFAULTS, CLADDING_FIELDS);
  const i = f.values;
  const r = calcCladding(i);
  const fits = r.perSheet > 0;
  const blank = `${fmt(r.blankW)} × ${fmt(r.blankH)} mm`;

  const warnings: string[] = [];
  if (i.openings >= r.grossArea) warnings.push("The openings are as large as the wall, so there is nothing left to clad.");
  if (!fits)
    warnings.push(`The blank (${blank}) is bigger than the sheet. Choose a larger sheet or a smaller panel.`);
  else if (r.panels > 0 && r.yieldPct < 70)
    warnings.push(
      `About ${fmt(100 - r.yieldPct)}% of every sheet becomes offcut. A panel module that nests better on the sheet would cut the waste.`
    );

  const rows = [
    { label: "Area to clad", value: `${fmt(r.netArea, 1)} m²`, sub: `${fmt(r.grossArea, 1)} m² gross − ${fmt(i.openings, 1)} m² openings` },
    { label: "Panels", value: `${fmt(r.panelsToMake)} to make`, sub: `${fmt(r.panels)} net + ${fmt(i.spares)}% spares` },
    { label: "Blank size", value: blank, sub: i.fold > 0 ? `Face plus ${fmt(i.fold)} mm return each edge` : "Flat panel" },
    { label: "Blanks per sheet", value: fits ? fmt(r.perSheet) : "None fit", sub: `${fmt(i.sheetWidth)} × ${fmt(i.sheetLength)} mm sheet` },
    { label: "Sheet area bought", value: fits ? `${fmt(r.boughtArea, 1)} m²` : "–" },
    { label: "Sheet yield", value: fits ? `${fmt(r.yieldPct, 1)}%` : "–", sub: "Share of each sheet used in panels" },
    { label: "Joint length", value: `${fmt(r.jointLength)} m`, sub: "Approximate, both directions" },
  ];

  const method = [
    { label: "Area to clad", formula: `${fmt(i.wallWidth, 2)} × ${fmt(i.wallHeight, 2)} m − ${fmt(i.openings, 1)} m² = ${fmt(r.netArea, 1)} m²` },
    {
      label: "Area each panel covers",
      formula: `(${fmt(i.panelWidth)} + ${fmt(i.joint)}) × (${fmt(i.panelHeight)} + ${fmt(i.joint)}) mm = ${fmt(r.pitchArea, 3)} m²`,
    },
    {
      label: "Panels",
      formula: `${fmt(r.netArea, 1)} ÷ ${fmt(r.pitchArea, 3)}, rounded up = ${fmt(r.panels)}; with ${fmt(i.spares)}% spares = ${fmt(r.panelsToMake)}`,
    },
    {
      label: "Blank size",
      formula: `(${fmt(i.panelWidth)} + 2 × ${fmt(i.fold)}) × (${fmt(i.panelHeight)} + 2 × ${fmt(i.fold)}) = ${blank}`,
    },
    {
      label: "Blanks per sheet",
      formula: `Whole blanks across × along the ${fmt(i.sheetWidth)} × ${fmt(i.sheetLength)} mm sheet, the better way round = ${fmt(r.perSheet)}`,
    },
    {
      label: "Sheets to order",
      formula: fits ? `${fmt(r.panelsToMake)} ÷ ${fmt(r.perSheet)}, rounded up = ${fmt(r.sheets)}` : "No blank fits on the sheet",
    },
    {
      label: "Sheet yield",
      formula: fits
        ? `${fmt(r.panelsToMake)} × ${fmt(r.blankArea, 3)} m² ÷ ${fmt(r.boughtArea, 2)} m² = ${fmt(r.yieldPct, 1)}%`
        : "–",
    },
    {
      label: "Joint length",
      formula: `${fmt(r.panels)} panels × (${fmt(r.pitchW)} + ${fmt(r.pitchH)}) mm = ${fmt(r.jointLength)} m`,
    },
  ];

  const context = [
    contextHeader(meta.slug, meta.name),
    `Inputs: wall ${fmt(i.wallWidth, 2)} × ${fmt(i.wallHeight, 2)} m, openings ${fmt(i.openings, 1)} m², panel ${fmt(i.panelWidth)} × ${fmt(i.panelHeight)} mm, joint ${fmt(i.joint)} mm, return ${fmt(i.fold)} mm, sheet ${fmt(i.sheetWidth)} × ${fmt(i.sheetLength)} mm, spares ${fmt(i.spares)}%.`,
    `Results: ${fmt(r.netArea, 1)} m² to clad, ${fmt(r.panelsToMake)} panels, ${fits ? `${fmt(r.perSheet)} per sheet, ${fmt(r.sheets)} sheets, ${fmt(r.yieldPct, 1)}% yield` : "blank does not fit the sheet"}, joints about ${fmt(r.jointLength)} m.`,
  ].join("\n");

  const field = (s: FieldSpec<keyof CladdingInput>) => (
    <NumberField
      key={s.key}
      id={`cld-${s.key}`}
      spec={s}
      value={f.raw[s.key]}
      error={f.errors[s.key]}
      onChange={(v) => f.set(s.key, v)}
    />
  );

  return (
    <CalcLayout
      meta={meta}
      valid={f.valid}
      inputs={
        <>
          <FieldGroup title="The wall and the panel">{CLADDING_MAIN.map(field)}</FieldGroup>
          <FieldGroup title="Assumptions" note="Edit these to match your panel design and supplier.">
            {CLADDING_ASSUMED.map(field)}
          </FieldGroup>
        </>
      }
      figure={<CladdingFigure i={i} r={r} />}
      headline={{ label: "Sheets to order", value: fits ? fmt(r.sheets) : "–" }}
      rows={rows}
      warning={warnings.join(" ") || undefined}
      method={method}
      context={context}
      onReset={f.reset}
    />
  );
}

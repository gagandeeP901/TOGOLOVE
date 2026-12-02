const GOLD = "#c9a24b";
const display = { fontFamily: "var(--font-display), Georgia, serif" };

export default function Logo({
  height = 40,
  withText = true,
}: {
  height?: number;
  withText?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/logo.png"
        alt="TOGOLOVE"
        style={{ height, width: "auto" }}
      />
      {withText && (
        <span
          translate="no"
          className="notranslate text-2xl tracking-[0.2em]"
          style={display}
        >
          TOGO<span style={{ color: GOLD }}>LOVE</span>
        </span>
      )}
    </span>
  );
}
// Colour tokens are CSS variables defined in app/assets/css/tailwind.scss, so
// utilities (`text-muted`) and stylesheets (`var(--muted)`) share one value.
// Breakpoints are Tailwind's defaults: sm (640px), md (768px), lg (1024px).
/** @type {Partial<import('tailwindcss').Config>} */
export default {
  theme: {
    extend: {
      colors: {
        paper: "var(--paper)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        plum: "var(--plum)",
        "plum-deep": "var(--plum-deep)",
        line: "var(--line)",
        surface: "var(--surface)",
        tint: "var(--tint)",
        night: "var(--night)",
      },
    },
  },
};

import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", md: "2rem" }, screens: { "2xl": "1240px" } },
    extend: {
      colors: {
        forest: { DEFAULT: "#1E4A2B", 50: "#EEF4EE", 100: "#DCE8DC", 600: "#2B6236", 700: "#1E4A2B", 800: "#163821", 900: "#0F2717" },
        leaf: { DEFAULT: "#7DB83A", 600: "#6AA22C" },
        kraft: { DEFAULT: "#C49A6C", 100: "#F3EADF", 200: "#E8D7C2", 400: "#D2AE84", 600: "#A97B4B", 800: "#7A5530" },
        paper: "#FAF8F4",
        ink: { DEFAULT: "#18201A", soft: "#4C574F", mute: "#7B857D" },
      },
      fontFamily: {
        sans: ["Manrope", "Noto Sans Armenian", "system-ui", "sans-serif"],
        display: ["Manrope", "Noto Sans Armenian", "system-ui", "sans-serif"],
      },
      borderRadius: { xl2: "1.25rem", xl3: "1.75rem" },
      boxShadow: {
        card: "0 1px 2px rgba(24,32,26,.04), 0 8px 24px -12px rgba(24,32,26,.12)",
        lift: "0 2px 4px rgba(24,32,26,.05), 0 24px 48px -20px rgba(24,32,26,.25)",
      },
      keyframes: {
        floaty: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
        fadeUp: { from: { opacity: "0", transform: "translateY(16px)" }, to: { opacity: "1", transform: "none" } },
        pop: { from: { opacity: "0", transform: "scale(.97) translateY(8px)" }, to: { opacity: "1", transform: "none" } },
      },
      animation: {
        floaty: "floaty 7s ease-in-out infinite",
        fadeUp: "fadeUp .7s cubic-bezier(.2,.7,.2,1) both",
        pop: "pop .28s cubic-bezier(.2,.7,.2,1) both",
      },
    },
  },
  plugins: [],
};
export default config;

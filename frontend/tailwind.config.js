/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ig: {
          bg: "#000000",
          card: "#121212",
          elevated: "#1a1a1a",
          border: "#262626",
          text: "#f5f5f5",
          secondary: "#a8a8a8",
          muted: "#6e6e6e",
          blue: "#0095f6",
          bluehover: "#1877f2",
          danger: "#ed4956",
        },
      },
      backgroundImage: {
        "ig-gradient":
          "linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)",
      },
    },
  },
  plugins: [],
};

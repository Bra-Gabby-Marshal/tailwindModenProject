/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{svelte,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      maxWidth: {
        '16':'16rem',
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    // ...
  ],
}
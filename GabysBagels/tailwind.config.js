module.exports = {
    content: [
      "./src/**/*.{html,js,jsx,ts,tsx,vue,svelte}", // Adjust paths to match your project
    ],
    theme: {
      extend: {
        /*"Intento fracasado" de aplicar las fuentes desde el archivo (manualmente creado 'tailwind.config.js')*/
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        lato: ['Lato', 'sans-serif'],
        arcade: ['"Press Start 2P"', 'cursive'],
        retro: ['VT323', 'monospace'],
        fancy: ['Pacifico', 'cursive']
      },
    },
    plugins: [],
  }
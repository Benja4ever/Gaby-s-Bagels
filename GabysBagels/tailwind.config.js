import defaultTheme from 'tailwindcss/defaultTheme'

export default {
    // Rutas de archivos a escanear (mantengo la estructura base)
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    theme: {
        extend: {
            // === 1. COLORES ===
            colors: {
                // Colores de Paleta: Usar la nomenclatura del index.css
                'primary-1': '#C66E4E',   // Bagel Tostado / Principal
                'secondary-1': '#366140', // Verde / Acento 1
                'secondary-2': '#4B4E54', // Gris Oscuro / Acento 2
                'secondary-3': '#F2E5AA', // Amarillo Suave / Acento 3
                
                // Colores Neutrales (Fondo y Tinta)
                'neutral-1': '#F4EFE4',   // Fondo Principal (Paper)
                'neutral-2': '#FFFFFF',   // Blanco
                'neutral-3': '#050316',   // Tinta / Texto Principal (Ink)

                // Alias para el tema base de Tailwind (bg-brand-paper, text-brand-ink)
                brand: {
                    ink: '#050316',   // color de texto principal (neutral-3)
                    paper: '#F4EFE4', // color de fondo principal (neutral-1)
                },
            },
            
            // === 2. TIPOGRAFÍA ===
            fontFamily: {
                // Fuentes H1/H2: Sofia Pro (importada localmente)
                display: ['Sofia Pro', ...defaultTheme.fontFamily.sans], 
                
                // Fuentes Párrafos, H4 y Botones: Ruda (importada de Google)
                sans: ['Ruda', ...defaultTheme.fontFamily.sans],
                
                // Fuente H3: Poppins (Fuente adicional)
                'heading-secondary': ['Poppins', ...defaultTheme.fontFamily.sans],
            },
            
            // === 3. JERARQUÍA DE TAMAÑOS ===
            fontSize: {
                // Responsive sizes are handled by CSS classes (titulo1, titulo2) or by media queries in the component
                'h1': ['3.5rem', { lineHeight: '1.2', fontWeight: '500' }],     // Cambiado a 500 (Elegante/Fina)
                'h2': ['2rem',   { lineHeight: '1.25', fontWeight: '400' }],    // Cambiado a 400 (Limpia/Regular)
                'h3': ['1.25rem',{ lineHeight: '1.3', fontWeight: '500' }],     // ≈20px (Poppins)
                'h4': ['1rem',   { lineHeight: '1.4', fontWeight: '600' }],     // ≈16px (Ruda)
                'body': ['1rem', { lineHeight: '1.7', fontWeight: '400' }],     // ≈16px (Ruda)
            },
            

        },
    },
    plugins: [],
}
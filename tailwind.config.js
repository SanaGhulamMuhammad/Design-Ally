/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Luxury Matte Base Scheme
        brandBg: '#080808',     // Deep obsidian background (pure black se zyada rich lagta hai)
        brandCard: '#121212',   // Premium container/box background
        brandText: '#F4F4F6',   // Soft pure linen white (eyes par chubhta nahi hai)
        brandMuted: '#7A7A82',  // Sophisticated medium slate grey (subtitles aur tags ke liye)
        brandBorder: '#222224', // Subtle border tone lines ke liye
        
        // Puraane colors ko rename kiya taake agar kahin use ho rahe hon toh crash na ho:
        'dark': '#080808',
        'primary': '#F4F4F6',
        'secondary': '#7A7A82',
        'accent': '#E5E5E5',
      },
   fontFamily: {
        // Is system sync se har file khud ba khud sharp ho jayegi
        display: ['Outfit', 'sans-serif'],    
sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],       
        'body': ['Outfit', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        // Premium vignette layer jo corners ko dark aur cinematic banata hai
        'vignette': 'radial-gradient(circle, transparent 20%, rgba(8,8,8,0.8) 100%)',
      }
    },
  },
  
  animation: {
        marquee: 'marquee 20s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
  plugins: [],
}
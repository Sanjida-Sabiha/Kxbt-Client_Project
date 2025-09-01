/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.{html,js}"],
  theme: {
    // Disable default container sizes
    container: {
      // Default values will be overridden
      center: true,
      padding: '0',
    },
    extend: {
      container: {
        center: true, 
        padding:'18px',
        screens: {
          sm: "100%",
          md: "100%",
          lg: "100%",
          xl: "1240px",
        },
      },
      fontFamily: {
        "Gilroy": ["Gilroy", "sans-serif"],
        "Inter": ["Inter", "serif"],
      },
      colors:{
        'primaryColor':'#000000',
        'secondaryColor':'#FFFFFF',
        'backBg':'#12131A',
        'cardBg':'#1C1E2D',
        'pinkBg':'#EDD9F6',
        'lavendarBg':'#E7E7FD',
        'btnBg':'#B1E40F',
        'borderColor':'#D9D9D9',
        
      },
      spacing:{
        '300':'300px',
        '370':'370px',
        '410':'410px',
        '474':'474px',
        '517':'517px',
        '548':'548px',
        '560':'560px',
        '595':'595px',
        '604':'604px',
        '817':'817px',
      },
      fontSize: {
        '22xl':'22px',
        '24xl': '24px',
        '26xl': '26px',
        '28xl':'28px',
        '30xl': '30px',
        '38xl':'38px',
        '40xl':'40px',
        '42xl':'42.37px',
        '44xl':'44px',
        '48xl':'48px',
        '70xl':'70px',
        '80xl':'80px',
        '100xl':'100px',
      },
      lineHeight: {
        '8': '30px',
        '32':'32px',
        '34':'34px',
        '38':'38px',
        '40':'40px',
        '42':'42px',
        '48':'48.42px',
        '50':'50px',
        '52':'52px',
        '54':'54px',
        '58':'58px',
        '64':'64px',
        '80':'80px',
        '110':'110px',
      },
      borderRadius:{
        'R_10':"10px",
        'R_20':"20px",
        'R_32':"32px",
        'R_100':"100px",
      },
      backgroundImage:{
        'gradientBg':'linear-gradient(180deg, #8097E8 0%, #234EE7 100%)',
      },
      borderImage: {
        gradient: 'linear-gradient(180deg, #8097E8 0%, #234EE7 100%)',
      },
    },
  },
  plugins: [function ({ addUtilities }) {
    addUtilities({
      '.border-gradient-1': {
          position: 'relative',
          borderRadius: '100%',
          overflow: 'hidden', /* Ensure the content is clipped by the border radius */
        },
        '.border-gradient-1::before': {
          content: '""',
          position: 'absolute',
          top: '0',
          left: '0',
          right: '0',
          bottom: '0',
          borderRadius: 'inherit',
          padding: '2px', /* Adjust the border width */
          background: 'linear-gradient(180deg, #8097E8 0%, #234EE7 100%)',
          webkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          webkitMaskComposite: 'destination-out',
          maskComposite: 'exclude',
        },
      })
    },
  ],
}
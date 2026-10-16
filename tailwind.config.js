/** @type {import('tailwindcss').Config} */
const fs = (size) => `calc(${size} * var(--fs, 1))`;

module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Vazirmatn Variable"', 'Vazirmatn', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', '"Noto Sans"', 'Tahoma', 'sans-serif'],
        display: ['"Kufi Display"', '"Vazirmatn Variable"', 'Vazirmatn', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', '"Noto Sans"', 'Tahoma', 'sans-serif'],
      },
      // اندازه‌ی متن‌ها در ضریب بخش (--fs) ضرب می‌شن تا از پنل ادمین برای هر بخش جدا قابل تنظیم باشن
      fontSize: {
        xs: [fs('0.75rem'), { lineHeight: fs('1rem') }],
        sm: [fs('0.875rem'), { lineHeight: fs('1.25rem') }],
        base: [fs('1rem'), { lineHeight: fs('1.5rem') }],
        lg: [fs('1.125rem'), { lineHeight: fs('1.75rem') }],
        xl: [fs('1.25rem'), { lineHeight: fs('1.75rem') }],
        '2xl': [fs('1.5rem'), { lineHeight: fs('2rem') }],
        '3xl': [fs('1.875rem'), { lineHeight: fs('2.25rem') }],
        '4xl': [fs('2.25rem'), { lineHeight: fs('2.5rem') }],
        '5xl': [fs('3rem'), { lineHeight: '1' }],
        '6xl': [fs('3.75rem'), { lineHeight: '1' }],
        '7xl': [fs('4.5rem'), { lineHeight: '1' }],
        '8xl': [fs('6rem'), { lineHeight: '1' }],
        '9xl': [fs('8rem'), { lineHeight: '1' }],
      },
      lineHeight: {
        3: fs('0.75rem'),
        4: fs('1rem'),
        5: fs('1.25rem'),
        6: fs('1.5rem'),
        7: fs('1.75rem'),
        8: fs('2rem'),
        9: fs('2.25rem'),
        10: fs('2.5rem'),
      },
      // رنگ‌ها از متغیرهای CSS در src/index.css میان تا تم روشن/تیره با یک کلاس عوض بشه
      colors: {
        bg: 'rgb(var(--c-bg) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        raised: 'rgb(var(--c-raised) / <alpha-value>)',
        line: 'rgb(var(--c-line) / <alpha-value>)',
        fg: 'rgb(var(--c-fg) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        lapis: 'rgb(var(--c-lapis) / <alpha-value>)',
        turq: 'rgb(var(--c-turq) / <alpha-value>)',
        saffron: 'rgb(var(--c-saffron) / <alpha-value>)',
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
      },
    },
  },
  plugins: [],
};

import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button className="theme-toggle" onClick={toggleTheme} type="button">
      {theme === 'light' ? 'Dark Mod' : 'Light Mod'}
    </button>
  );
};

export default ThemeToggle;

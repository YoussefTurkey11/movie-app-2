import { useTheme } from "../../hooks/useTheme";

const Button = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button onClick={toggleTheme}>{theme === "dark" ? "☀️" : "🌙"}</button>
  );
};

export default Button;

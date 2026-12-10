import { useState, useEffect } from 'react';
import { Button, ButtonGroup } from 'react-bootstrap';
import { BsSun, BsMoon } from 'react-icons/bs'; // иконки солнца и луны

function ThemeSwitcher() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <ButtonGroup size="sm">
      <Button
        variant={theme === 'light' ? 'primary' : 'outline-secondary'}
        onClick={() => setTheme('light')}
        title="Светлая тема"
      >
        <BsSun size={18} />
      </Button>
      <Button
        variant={theme === 'dark' ? 'primary' : 'outline-secondary'}
        onClick={() => setTheme('dark')}
        title="Тёмная тема"
      >
        <BsMoon size={18} />
      </Button>
    </ButtonGroup>
  );
}

export default ThemeSwitcher;
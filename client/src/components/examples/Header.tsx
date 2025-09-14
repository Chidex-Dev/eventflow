import { useState } from 'react';
import Header from '../Header';

export default function HeaderExample() {
  const [isDark, setIsDark] = useState(false);

  const handleToggleTheme = () => {
    setIsDark(!isDark);
    console.log('Theme toggled to:', !isDark ? 'dark' : 'light');
  };

  return (
    <div className={isDark ? 'dark' : ''}>
      <div className="min-h-screen bg-background">
        <Header isDark={isDark} onToggleTheme={handleToggleTheme} />
        <div className="p-8">
          <h2 className="text-2xl font-semibold text-foreground">Header Component</h2>
          <p className="text-muted-foreground">Responsive navigation with theme toggle and mobile menu.</p>
        </div>
      </div>
    </div>
  );
}
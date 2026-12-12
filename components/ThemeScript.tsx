export function ThemeScript() {
  const script = `(function(){try{var d=document.documentElement;var s=localStorage.getItem('theme');var m=window.matchMedia('(prefers-color-scheme: dark)').matches;var t=s==='dark'||(s!=='light'&&m)?'dark':'light';if(t==='dark')d.classList.add('dark');else d.classList.remove('dark');}catch(e){}})();`;

  return (
    <script
      dangerouslySetInnerHTML={{ __html: script }}
      suppressHydrationWarning
    />
  );
}

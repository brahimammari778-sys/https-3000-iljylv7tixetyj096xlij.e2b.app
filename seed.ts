@import "tailwindcss";

@theme {
  --color-amber-50: #fffbeb;
  --color-amber-100: #fef3c7;
  --color-amber-200: #fde68a;
  --color-amber-300: #fcd34d;
  --color-amber-400: #fbbf24;
  --color-amber-500: #f59e0b;
  --color-amber-600: #d97706;
  --color-amber-700: #b45309;
  --color-amber-800: #92400e;
  --color-amber-900: #78350f;
  --color-emerald-600: #059669;
  --color-emerald-700: #047857;
  --color-emerald-800: #065f46;
  --color-rose-600: #e11d48;
  --color-rose-700: #be123c;
  --color-slate-50: #f8fafc;
  --color-slate-100: #f1f5f9;
  --color-slate-200: #e2e8f0;
  --color-slate-300: #cbd5e1;
  --color-slate-400: #94a3b8;
  --color-slate-500: #64748b;
  --color-slate-600: #475569;
  --color-slate-700: #334155;
  --color-slate-800: #1e293b;
  --color-slate-900: #0f172a;
  --font-sans: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  --font-arabic: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: var(--font-sans);
}

.moroccan-pattern {
  background-image: 
    radial-gradient(circle at 25% 25%, rgba(245, 158, 11, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 75% 75%, rgba(5, 150, 105, 0.1) 0%, transparent 50%);
}

.moroccan-border {
  border-image: repeating-linear-gradient(
    90deg,
    #d97706 0px,
    #d97706 4px,
    transparent 4px,
    transparent 12px
  ) 1;
}

.hero-gradient {
  background: linear-gradient(135deg, #78350f 0%, #92400e 25%, #b45309 50%, #d97706 75%, #f59e0b 100%);
}

.gold-gradient {
  background: linear-gradient(135deg, #fbbf24, #f59e0b, #d97706);
}

.dark-gradient {
  background: linear-gradient(135deg, #1e293b, #0f172a);
}

.card-hover {
  transition: all 0.3s ease;
}
.card-hover:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0,0,0,0.15);
}

.btn-primary {
  background: linear-gradient(135deg, #d97706, #f59e0b);
  color: white;
  padding: 12px 24px;
  border-radius: 12px;
  font-weight: 600;
  transition: all 0.3s ease;
  cursor: pointer;
  border: none;
}
.btn-primary:hover {
  background: linear-gradient(135deg, #b45309, #d97706);
  transform: translateY(-2px);
}

.btn-secondary {
  background: linear-gradient(135deg, #059669, #10b981);
  color: white;
  padding: 12px 24px;
  border-radius: 12px;
  font-weight: 600;
  transition: all 0.3s ease;
  cursor: pointer;
  border: none;
}
.btn-secondary:hover {
  background: linear-gradient(135deg, #047857, #059669);
  transform: translateY(-2px);
}

.section-pattern {
  position: relative;
  overflow: hidden;
}
.section-pattern::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: repeating-conic-gradient(
    rgba(245, 158, 11, 0.03) 0% 25%, 
    transparent 0% 50%
  ) 0 0 / 60px 60px;
  pointer-events: none;
}

input, textarea, select {
  transition: border-color 0.2s ease;
}
input:focus, textarea:focus, select:focus {
  outline: none;
  border-color: #d97706;
  box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.2);
}

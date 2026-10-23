import { useEffect, useState } from 'react'
type Appearance = 'light' | 'dark' | 'system'
declare global {
  interface Window {
    healthtekAppearance: { get: () => Appearance; set: (value: Appearance) => void }
  }
}
const choices = [['light', '☀', 'Claro'], ['dark', '☾', 'Oscuro'], ['system', '▣', 'Sistema']] as const
export default function AppearanceSelector() {
  const [value, setValue] = useState<Appearance>(() => window.healthtekAppearance.get())
  useEffect(() => {
    const sync = () => setValue(window.healthtekAppearance.get())
    window.addEventListener('appearancechange', sync)
    return () => window.removeEventListener('appearancechange', sync)
  }, [])
  return <fieldset className="appearance-switch"><legend>Apariencia del sitio</legend><span className="appearance-thumb" aria-hidden="true"/>{choices.map(([mode, icon, label]) => <label key={mode} title={mode === 'system' ? 'Sigue la apariencia del sistema' : `Modo ${label.toLowerCase()}`}><input type="radio" name="appearance" value={mode} checked={value === mode} onChange={() => window.healthtekAppearance.set(mode)}/><span><b aria-hidden="true">{icon}</b>{label}</span></label>)}</fieldset>
}
// Branding comes from the [app] section of config.toml. The server injects it
// into index.html as window.__BRANDING__ (absent in the Vite dev server, where
// the WaFlow defaults are used).
export interface Branding {
  name: string
  tagline: string
  logoUrl: string
  sourceUrl: string
}

const WAFLOW_SOURCE = 'https://github.com/bhupendrakingle/waflow-source'

const WAFLOW_DEFAULTS = {
  name: 'WaFlow',
  tagline: 'Conversations that convert',
  logo_url: 'branding/waflow-logo.svg',
}

export function getBranding(): Branding {
  const raw: Record<string, string | undefined> = (window as any).__BRANDING__ ?? WAFLOW_DEFAULTS
  return {
    name: raw.name || WAFLOW_DEFAULTS.name,
    tagline: raw.tagline || '',
    logoUrl: raw.logo_url || '',
    sourceUrl: raw.source_url || WAFLOW_SOURCE,
  }
}

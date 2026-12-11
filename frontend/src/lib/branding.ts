// Branding comes from the [app] section of config.toml. The server injects it
// into index.html as window.__BRANDING__; it is absent in the Vite dev server.
export interface Branding {
  name: string
  tagline: string
  logoUrl: string
  sourceUrl: string
}

const UPSTREAM_SOURCE = 'https://github.com/shridarpatil/whatomate'

export function getBranding(): Branding {
  const raw: Record<string, string | undefined> = (window as any).__BRANDING__ ?? {}
  return {
    name: raw.name || 'WaFlow',
    tagline: raw.tagline ?? 'by Transformics',
    logoUrl: raw.logo_url || 'branding/waflow-logo.svg',
    sourceUrl: raw.source_url || UPSTREAM_SOURCE,
  }
}

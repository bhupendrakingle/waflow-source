// Branding comes from the [app] section of config.toml. The server injects it
// into index.html as window.__BRANDING__ (absent in the Vite dev server, where
// the WaFlow defaults are used).
export interface Branding {
  name: string
  tagline: string
  logoUrl: string
  logoDarkUrl: string
  sourceUrl: string
  vendor: {
    name: string
    url: string
    logoUrl: string
    logoDarkUrl: string
  }
}

const WAFLOW_SOURCE = 'https://github.com/bhupendrakingle/waflow-source'

const WAFLOW_DEFAULTS: Record<string, string> = {
  name: 'WaFlow',
  tagline: 'Conversations that convert',
  logo_url: 'branding/waflow-logo.svg',
  logo_dark_url: 'branding/waflow-logo-dark.svg',
  vendor_name: 'Transformics',
  vendor_url: 'https://transformics.co.in/',
  vendor_logo_url: 'branding/transformics-logo.png',
  vendor_logo_dark_url: 'branding/transformics-logo-dark.png',
}

export function getBranding(): Branding {
  const raw: Record<string, string | undefined> = (window as any).__BRANDING__ ?? WAFLOW_DEFAULTS
  const vendorLogo = raw.vendor_logo_url || ''
  return {
    name: raw.name || WAFLOW_DEFAULTS.name,
    tagline: raw.tagline || '',
    logoUrl: raw.logo_url || '',
    logoDarkUrl: raw.logo_dark_url || raw.logo_url || '',
    sourceUrl: raw.source_url || WAFLOW_SOURCE,
    vendor: {
      name: raw.vendor_name || '',
      url: raw.vendor_url || '',
      logoUrl: vendorLogo,
      logoDarkUrl: raw.vendor_logo_dark_url || vendorLogo,
    },
  }
}

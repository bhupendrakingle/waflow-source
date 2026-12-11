package frontend

import (
	"strings"
	"testing"
)

const sampleIndex = `<head><link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><meta name="description" content="WaFlow - WhatsApp Business Platform"><title>WaFlow</title></head>`

func TestApplyBranding(t *testing.T) {
	out := applyBranding(sampleIndex, Branding{Name: "Acme <Chat>", FaviconURL: "https://x.test/f.png"})
	for _, want := range []string{
		"<title>Acme &lt;Chat&gt;</title>",
		`<meta name="description" content="Acme &lt;Chat&gt; - WhatsApp Business Platform">`,
		`<link rel="icon" href="https://x.test/f.png">`,
	} {
		if !strings.Contains(out, want) {
			t.Errorf("missing %q in %s", want, out)
		}
	}
	if strings.Contains(out, "apple-touch-icon.png") {
		t.Errorf("default apple-touch icon should be replaced: %s", out)
	}
}

func TestApplyBrandingEmptyKeepsDefaults(t *testing.T) {
	if out := applyBranding(sampleIndex, Branding{}); out != sampleIndex {
		t.Errorf("expected unchanged, got %s", out)
	}
}

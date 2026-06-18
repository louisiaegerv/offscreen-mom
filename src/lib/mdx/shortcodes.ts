export function parseShortcodes(content: string): string {
  return (
    content
      .replace(
        /\[\[callout\s+type="([^"]+)"\]\]([\s\S]*?)\[\[\/callout\]\]/g,
        '<Callout type="$1">$2</Callout>'
      )
      .replace(/\[\[product\s+id="([^"]+)"\]\]/g, "<ProductCard id=\"$1\" />")
      .replace(
        /\[\[affiliate\s+url="([^"]+)"\s+title="([^"]+)"\]\]/g,
        '<AffiliateLink url="$1" title="$2" />'
      )
      .replace(/\[\[gallery\s+images="([^"]+)"\]\]/g, '<Gallery images="$1" />')
      .replace(/\[\[affiliate-disclosure\]\]/g, "<AffiliateDisclosure />")
  );
}

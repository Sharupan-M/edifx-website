# EDIFX search launch

Preferred public URL: https://www.mredifx.com

## Production deployment
Set these environment variables on the live hosting project and rebuild:

```
NEXT_PUBLIC_SITE_URL=https://www.mredifx.com
SITE_INDEXABLE=true
```

Keep SITE_INDEXABLE=false for development/staging. Vercel preview deployments remain noindex regardless of this flag. Use one preferred host; configure HTTPS and permanent redirects from www to the preferred non-www host with the hosting/domain provider. Do not change canonical URLs to a deployment-provider hostname.

## Verify after publishing
- Homepage canonical: https://www.mredifx.com
- Portfolio canonical: https://www.mredifx.com/portfolio
- Blog canonical: https://www.mredifx.com/blog
- Each page has its own title, description and social metadata.
- robots.txt permits crawling; sitemap.xml lists the three canonical pages.
- Live pages do not contain noindex; preview pages do.
- Confirm DNS and HTTPS, then verify the domain property in Google Search Console with its supplied DNS record. Submit https://www.mredifx.com/sitemap.xml and inspect the three URLs. Request indexing for the published pages.
- Add the same sitemap in Bing Webmaster Tools if desired.

## Content and ranking
The portfolio and journal remain consolidated as requested. Fragment links are navigation within a page, not separately indexable service/article pages. Current service and article redirects point to those sections. No artificial country pages or unsupported hreflang variants have been added.

Add approved project films, descriptive project summaries, actual client feedback and authorized client logos. The supplied hero video is not presented as a verified client case study. No invented reviews, local office addresses, performance results, or VideoObject metadata were added.

Use Search Console impressions and queries to guide future content: real estate video editing, property walkthrough editing, event video editing, event highlight editing and related client questions. English content supports English-language searches across the target markets; additional languages require actual translations and corresponding localized URLs.

Search rankings depend on competition, content quality, links and many other factors. Technical SEO and submission do not guarantee indexing or first position.

## Production domain update

In the hosting project's production environment, set `NEXT_PUBLIC_SITE_URL=https://www.mredifx.com` and `SITE_INDEXABLE=true`, then redeploy. Keep indexing disabled for previews. An existing environment variable overrides the source-code default.

After deployment, verify that `/robots.txt` allows crawling, `/sitemap.xml` lists the www.mredifx.com pages, and page source contains the new canonical URLs without a noindex directive. Redirect the non-www domain to https://www.mredifx.com in the hosting domain settings.

# Surafel Tariku Fanta — Portfolio update

Static website designed for your existing Netlify project. No build command, Node.js or database required.

## Review locally
Open index.html in a browser. The offline form explicitly indicates that it cannot send messages. Name, email, subject and message fields are ready for the deployed site.

## Preserve the original portfolio before publishing
1. Sign in to Netlify and open the existing **surafel-portfolio** project. Do not delete or rename the project or its deploys.
2. Identify its current successful production deployment. Copy the exact deploy permalink, open it, and verify that it displays the original portfolio. Retain and export the original source as a backup; for a long-term archive, retain a separate verified archive deployment if needed. Avoid relying on an unverified or invented address.
3. Review the new portfolio and determine whether the project is Git-connected or manually deployed. If Git-connected, create a branch and review a deploy preview before merging. If manually deployed, upload this package's website files in the existing project's deployment area, using a preview/draft where supported.
4. Ensure Netlify Forms detection is enabled before deploying. The static form named **portfolio-contact** includes a honeypot field along with a custom success page, thanks.html. Review the form after it has been detected.
5. In Netlify form notification settings, configure email notifications for portfolio-contact to **suraatte@gmail.com**. Submit a clearly labeled test message with non-sensitive contents, then verify both the submission in Netlify and inbox notification delivery.
6. Publish the verified new deployment at the current primary URL, keeping the original deploy permalink/verified archive URL intact. Verify both URLs and the new form. If deployment or form verification fails, keep the original live version or roll back to the original deployment until the issue is resolved.

## Content and design
- Professional history and current role follow the December 2026 résumé.
- The profile portrait and satellite catalogue screenshot come from the existing public portfolio. The refreshed color palette follows the original site's navy header (#040b14), blue accent (#149ddd), and white background.
- Restores the original achievement figures, skill ratings, all five testimonials, and contact form (name, email, subject and message).
- Adds Wazuh security monitoring, the user-confirmed 90% ICT Infrastructure proficiency, team leadership and the updated research interests. The hospital patient engagement application reflects the user's independent end-to-end design and development.
- Research interests are presented as interests, not completed research or qualifications.
- No private résumé reference contacts, internal hospital data or confidential screenshots are included.
- The new form needs Netlify Forms detection and email notification configuration on the hosting account; it does not send messages from the downloaded preview.

## Portfolio assistant
The site includes a free, rule-based portfolio assistant in portfolio-assistant.js. It answers questions about the public portfolio using predefined responses, links to relevant website sections, and makes no network requests. Messages are not sent or stored. No external API key or paid model is required.

## Search engine optimization
- A descriptive title and description include the full name, exact current role, employer and specialties; no keyword stuffing.
- Homepage canonical points to the confirmed primary domain: https://surafel-portfolio.netlify.app/. The classic variant should point to the same canonical homepage by default.
- Structured JSON-LD describes the WebSite, ProfilePage and Person with public work, education, professional specialties and social profile links. It does not claim guarantees of enhanced search results.
- Sharing metadata includes Open Graph and Twitter/X cards with portrait image and alt text.
- robots.txt allows crawl, points to sitemap.xml, and sitemap.xml lists the canonical homepage only. The form thank-you page remains noindex and is excluded from the sitemap.
- After deploying, check HTTP 200 for the site, robots.txt, sitemap.xml and assets/profile.jpg; verify the actual HTML source, then add/verify the site in Google Search Console and Bing Webmaster Tools and submit sitemap.xml. Run PageSpeed Insights and Rich Results Test on the live URL. Inspect indexing and request indexing of the main page once. Search engines decide when to crawl/index and what result to show; no ranking is guaranteed.

### Public résumé and CV downloads
The updated professional résumé (one page) and curriculum vitae (two pages) are bundled as PDFs. The download buttons and portfolio assistant point to the same documents under `assets/documents/`. No account or API key is needed. Private third-party references and dates of birth are omitted.

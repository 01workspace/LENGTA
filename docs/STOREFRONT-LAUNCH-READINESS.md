# LENGTA storefront — launch readiness

**Status:** Development draft. Not approved for production.

## Implemented in this development branch
- Responsive brand homepage and shared site navigation.
- Collections index for The Art of Lace, Sculpted Silhouettes and After Hours.
- Individual editorial collection pages with static route generation and page metadata.
- Custom not-found page.
- Responsive collection layouts and keyboard-friendly semantic links.
- Explicit development-status copy so collection concepts are not misrepresented as purchasable products.

## Not yet launch-ready
The repository does not yet contain a verified product catalogue, product technical data, pricing, inventory, SKU/variant data, size/fit guidance, checkout, payment processing, shipping configuration, customer accounts, order management, returns policy, privacy policy, terms, customer-support contacts or production analytics.

No product price, material composition, fit claim, availability, certification, shipping promise or legal statement should be invented to make the shop appear complete.

## Required before ecommerce launch
1. Approve final logo files, licensed typefaces and production art direction.
2. Select and clear production photography; record creator/license and adult model-release status for every image.
3. Approve product technical packs, materials, care instructions, size chart, fit standards, SKUs and variants.
4. Confirm supplier, manufacturing, quality-control and costing.
5. Approve retail pricing, currency, tax treatment, launch geography and inventory.
6. Configure secure ecommerce backend, payments, order emails, customer data controls and inventory.
7. Approve shipping, delivery, returns, refunds, privacy, terms and customer-support details with qualified local review.
8. Test mobile/desktop layouts, navigation, accessibility, forms, checkout, payment failure/success, order lifecycle and transactional emails.
9. Run production build and automated checks in the deployment environment.
10. Review a private preview and obtain explicit production-publishing approval.

## Asset note
The supplied image archive contains assets that require sorting and rights review before production use. Exclude files identified as SAXI and any other non-LENGTA brand assets. Preserve originals and document usage permissions. The current collection graphics are CSS editorial placeholders, not product photography.

## Deployment guardrail
This work is isolated on `work/storefront-completion-v1` and is intended for review into `migration/nextjs-storefront`. It has not been merged into `main`, deployed or published. Production changes require explicit approval.

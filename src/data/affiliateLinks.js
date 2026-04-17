// Central affiliate configuration for Rubs
export const affiliateConfig = {
  amazon: {
    tag: 'rubs-21',
    baseUrl: 'https://www.amazon.in',
  },
  flipkart: {
    affiliateId: 'rubs-flipkart',
    baseUrl: 'https://www.flipkart.com',
  },
};

/**
 * Build an Amazon affiliate URL by ASIN
 * @param {string} asin - Amazon product ASIN
 * @returns {string} Full affiliate URL
 */
export const buildAmazonLink = (asin) =>
  `${affiliateConfig.amazon.baseUrl}/dp/${asin}?tag=${affiliateConfig.amazon.tag}`;

/**
 * Append affiliate tag to any Amazon URL
 * @param {string} url - Raw Amazon product URL
 * @returns {string} URL with affiliate tag appended
 */
export const tagAmazonUrl = (url) => {
  try {
    const u = new URL(url);
    u.searchParams.set('tag', affiliateConfig.amazon.tag);
    return u.toString();
  } catch {
    return url;
  }
};

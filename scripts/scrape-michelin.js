/*
 * Run this script from the browser console on the Michelin São Paulo listing.
 * It reads the rendered first-page cards and downloads the restaurant cache.
 */
(async () => {
  const sourceUrl =
    'https://guide.michelin.com/en/br/sao-paulo-region/sao-paulo/restaurants';

  try {
    const currentPage = new URL(window.location.href);
    const sourcePage = new URL(sourceUrl);
    const normalizePath = (pathname) => pathname.replace(/\/+$/, '').toLowerCase();
    const validHosts = new Set(['guide.michelin.com', 'www.guide.michelin.com']);

    if (
      !validHosts.has(currentPage.hostname.toLowerCase()) ||
      normalizePath(currentPage.pathname) !== normalizePath(sourcePage.pathname)
    ) {
      throw new Error(`Open ${sourceUrl} in this tab before running the scraper.`);
    }

    // Check the listing endpoint, then scrape its already-rendered DOM below.
    const response = await fetch(sourceUrl, { credentials: 'same-origin' });
    if (!response.ok) {
      throw new Error(`Michelin request failed (${response.status})`);
    }

    const resultsHeading = [...document.querySelectorAll('h1, h2, h3')].find(
      (heading) => /1\s*[-–]\s*\d+\s+of\s+\d+\s+restaurants/i.test(heading.textContent),
    );
    if (!resultsHeading) {
      throw new Error(
        'Could not find the first-page restaurant count in the live page.',
      );
    }

    const pageSize = Number(
      resultsHeading.textContent.match(
        /1\s*[-–]\s*(\d+)\s+of\s+\d+\s+restaurants/i,
      )?.[1],
    );
    const pageCards = [...document.querySelectorAll('.js-restaurant__list_item')]
      .filter((card) => card.querySelector('h2, h3'))
      .slice(0, pageSize);

    if (!Number.isInteger(pageSize) || pageSize < 1 || pageCards.length !== pageSize) {
      throw new Error(
        `Expected ${pageSize || 'the'} first-page restaurant cards, but found ${pageCards.length}.`,
      );
    }

    const cardsByName = new Map();
    for (const card of pageCards) {
      const heading = card.querySelector('h2, h3');
      const name = heading.textContent.trim();
      if (!name || cardsByName.has(name)) {
        throw new Error(
          `A restaurant card has a missing or duplicate name: ${name || '(empty)'}.`,
        );
      }
      cardsByName.set(name, { card, heading });
    }

    const restaurants = [...cardsByName].flatMap(([name, { card, heading }]) => {
      const stars = card.querySelectorAll(
        'img.michelin-award[src*="michelin-star_"]',
      ).length;
      if (![1, 2, 3].includes(stars)) return [];

      const detailLink = heading.querySelector('a[href*="/restaurant/"]');
      if (!detailLink) {
        throw new Error(`Could not find a Michelin detail link for ${name}.`);
      }

      const lines = card.innerText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);
      const location = lines.find((line) => /São Paulo, Brazil/i.test(line)) ?? '';
      const priceLine = lines.find((line) => /^(?:\$+|€+)\s*·/.test(line)) ?? '';
      const priceAndCuisine = priceLine.match(/^((?:\$+|€+))\s*·\s*(.+)$/);
      const galleryImage = card
        .querySelector('[data-gallery-image]')
        ?.getAttribute('data-gallery-image')
        ?.split(',')[0];
      const imageWrapper = card.querySelector('.image-wrapper');
      const backgroundImage = imageWrapper
        ? getComputedStyle(imageWrapper).backgroundImage
        : '';
      const backgroundUrl = backgroundImage.match(/^url\(["']?(.*?)["']?\)$/)?.[1];
      const image =
        galleryImage ?? backgroundUrl ?? imageWrapper?.getAttribute('data-bg') ?? '';

      return [
        {
          name,
          stars,
          location,
          price: priceAndCuisine?.[1] ?? '',
          cuisine: priceAndCuisine?.[2] ?? '',
          url: new URL(detailLink.getAttribute('href'), sourceUrl).href,
          image: image ? new URL(image, sourceUrl).href : '',
        },
      ];
    });

    if (!restaurants.length) {
      throw new Error(
        'No one-, two-, or three-star restaurants were found on page one.',
      );
    }

    const cache = {
      source: sourceUrl,
      scrapedAt: new Date().toISOString(),
      scope: 'first-page',
      restaurants,
    };
    const blob = new Blob([`${JSON.stringify(cache, null, 2)}\n`], {
      type: 'application/json',
    });
    const downloadUrl = URL.createObjectURL(blob);
    const downloadLink = document.createElement('a');
    downloadLink.href = downloadUrl;
    downloadLink.download = 'restaurants.json';
    downloadLink.click();
    URL.revokeObjectURL(downloadUrl);
    console.info(
      `Downloaded ${restaurants.length} starred restaurants from ${pageSize} first-page cards.`,
    );
  } catch (error) {
    console.error('Michelin restaurant scraping failed:', error);
  }
})();

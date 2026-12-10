import './style.css';

const RESTAURANTS_URL = '/data/restaurants.json';
const STAR_SECTIONS = [3, 2, 1];

const isHttpsUrl = (value) => {
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
};

const createRestaurantCard = (restaurant) => {
  const article = document.createElement('article');
  article.className = 'restaurant-card';

  if (restaurant.image && isHttpsUrl(restaurant.image)) {
    const image = document.createElement('img');
    image.src = restaurant.image;
    image.alt = '';
    image.loading = 'lazy';
    article.append(image);
  }

  const heading = document.createElement('h3');
  const link = document.createElement('a');
  if (isHttpsUrl(restaurant.url)) {
    link.href = restaurant.url;
    link.textContent = restaurant.name;
    heading.append(link);
  } else {
    heading.textContent = restaurant.name;
  }

  const description = document.createElement('p');
  description.textContent = [restaurant.location, restaurant.price, restaurant.cuisine]
    .filter(Boolean)
    .join(' · ');

  article.append(heading, description);
  return article;
};

class RestaurantCarousel extends HTMLElement {
  set restaurants(restaurants) {
    this.replaceChildren();
    this.setAttribute('role', 'region');
    this.setAttribute('aria-label', 'One-star Michelin restaurants');
    this.setAttribute('aria-roledescription', 'carousel');

    if (!restaurants.length) return;

    const controls = document.createElement('div');
    controls.className = 'restaurant-carousel-controls';

    const track = document.createElement('ol');
    track.className = 'restaurant-carousel-track';
    track.tabIndex = 0;
    track.setAttribute('aria-label', 'One-star restaurants');

    const previousButton = document.createElement('button');
    previousButton.className = 'restaurant-carousel-button';
    previousButton.type = 'button';
    previousButton.textContent = 'Previous';
    previousButton.setAttribute('aria-label', 'Show previous restaurants');
    previousButton.addEventListener('click', () => {
      track.scrollBy({ left: -track.clientWidth, behavior: 'smooth' });
    });

    const nextButton = document.createElement('button');
    nextButton.className = 'restaurant-carousel-button';
    nextButton.type = 'button';
    nextButton.textContent = 'Next';
    nextButton.setAttribute('aria-label', 'Show next restaurants');
    nextButton.addEventListener('click', () => {
      track.scrollBy({ left: track.clientWidth, behavior: 'smooth' });
    });

    controls.append(previousButton, nextButton);

    restaurants.forEach((restaurant, index) => {
      const slide = document.createElement('li');
      slide.className = 'restaurant-carousel-slide';
      slide.setAttribute('aria-roledescription', 'slide');
      slide.setAttribute('aria-label', `${index + 1} of ${restaurants.length}`);

      const card = createRestaurantCard(restaurant);
      slide.append(card);
      track.append(slide);
    });

    this.append(controls, track);
  }
}

customElements.define('restaurant-carousel', RestaurantCarousel);

const hydrateRestaurantSections = async () => {
  try {
    const response = await fetch(RESTAURANTS_URL);
    if (!response.ok) {
      throw new Error(`Restaurant cache request failed (${response.status})`);
    }

    const cache = await response.json();
    const restaurants = Array.isArray(cache.restaurants) ? cache.restaurants : [];

    for (const stars of STAR_SECTIONS) {
      const section = document
        .querySelector(`#${['', 'one', 'two', 'three'][stars]}-star-heading`)
        ?.closest('section');
      if (!section) continue;

      const entries = restaurants.filter((restaurant) => restaurant.stars === stars);

      if (stars === 1) {
        section.querySelector('restaurant-carousel').restaurants = entries;
        continue;
      }

      const list = section.querySelector('.restaurant-list');
      for (const restaurant of entries) {
        const item = document.createElement('li');
        item.append(createRestaurantCard(restaurant));
        list?.append(item);
      }
    }
  } catch (error) {
    console.error('Unable to load the Michelin restaurant cache:', error);
  }
};

hydrateRestaurantSections();

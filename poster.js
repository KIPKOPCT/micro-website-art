const postersData = [
  {
    image: "Images/Ancient-img/poster-1.jpg",
    description: `Join us for the Book Launch Event: Discover the Wonder of the Nile, where we celebrate the release of the ultimate single-volume guide to Ancient Egypt.
    
    
    This remarkable book brings thousands of years of history to life, covering the period from 3200 B.C. to 1070 B.C. Readers will explore over 1,500 entries on powerful gods, famous pharaohs, and ancient cities, along with more than 175 maps, timelines, and illustrations. 
    
    Special features include detailed insights into the pyramids, the Great Sphinx, the Egyptian military, and everyday life along the Nile. The event will take place on 26 July 2026 at 19:00 at 26 Canary Street, Auckland Park, Johannesburg. Seats are limited, so register early using the QR code or Google Forms link to secure your place.`,
  },
  {
    image: "Images/Ancient-img/poster-2.jpg",
    description: `Join us for the Book Launch Event: Discover the Wonder of the Nile, where we celebrate the release of the ultimate single-volume guide to Ancient Egypt.
    
    
    This remarkable book brings thousands of years of history to life, covering the period from 3200 B.C. to 1070 B.C. Readers will explore over 1,500 entries on powerful gods, famous pharaohs, and ancient cities, along with more than 175 maps, timelines, and illustrations. 
    
    Special features include detailed insights into the pyramids, the Great Sphinx, the Egyptian military, and everyday life along the Nile. The event will take place on 26 July 2026 at 19:00 at 26 Canary Street, Auckland Park, Johannesburg. Seats are limited, so register early using the QR code or Google Forms link to secure your place.`,
  },
  {
    image: "Images/Ancient-img/poster-3.jpg",
    description: `Join us for the Book Launch Event: Discover the Wonder of the Nile, where we celebrate the release of the ultimate single-volume guide to Ancient Egypt.
    
    
    This remarkable book brings thousands of years of history to life, covering the period from 3200 B.C. to 1070 B.C. Readers will explore over 1,500 entries on powerful gods, famous pharaohs, and ancient cities, along with more than 175 maps, timelines, and illustrations. 
    
    Special features include detailed insights into the pyramids, the Great Sphinx, the Egyptian military, and everyday life along the Nile. The event will take place on 26 July 2026 at 19:00 at 26 Canary Street, Auckland Park, Johannesburg. Seats are limited, so register early using the QR code or Google Forms link to secure your place.`,
  },
];

let currentIndex = 0;
let isAnimating = false;

const posterContainer = document.querySelector(".posters-container");
const posterImage = document.querySelector(".poster-cover img");
const posterDescription = document.querySelector(".poster-info p");
const leftBtn = document.querySelector(".left-btn");
const rightBtn = document.querySelector(".right-btn");

function updatePoster(index, direction) {
  if (isAnimating) return;
  isAnimating = true;

  const poster = postersData[index];

  posterImage.style.transition = "opacity 0.3s ease-in-out";
  posterImage.style.opacity = "0";

  posterDescription.style.transition =
    "opacity 0.3s ease-in-out, transform 0.3s ease-in-out";
  posterDescription.style.opacity = "0";
  posterDescription.style.transform =
    direction === "right" ? "translateX(-20px)" : "translateX(20px)";

  setTimeout(() => {
    posterImage.src = poster.image;
    posterDescription.textContent = poster.description;

    posterImage.style.opacity = "1";

    posterDescription.style.opacity = "1";
    posterDescription.style.transform = "translateX(0)";

    setTimeout(() => {
      isAnimating = false;
    }, 300);
  }, 300);
}

leftBtn.addEventListener("click", function () {
  const newIndex = (currentIndex - 1 + postersData.length) % postersData.length;
  updatePoster(newIndex, "left");
  currentIndex = newIndex;
});

rightBtn.addEventListener("click", function () {
  const newIndex = (currentIndex + 1) % postersData.length;
  updatePoster(newIndex, "right");
  currentIndex = newIndex;
});

// Initialize first poster
posterImage.src = postersData[0].image;
posterDescription.textContent = postersData[0].description;

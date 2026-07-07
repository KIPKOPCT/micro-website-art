const slides = [
  {
    image: "Images/scroll-images/Rameses/pose-2.png",

    title: "ANCIENT LEGACY",

    text: "Discover the rich history and lasting legacy of Ancient Egypt. Explore a civilization known for its powerful pharaohs, impressive monuments, and remarkable achievements that continue to inspire the world.",
  },

  {
    image: "Images/scroll-images/Rameses/pose-3.png",

    title: "ROYAL JOURNEY",

    text: "Follow the journey of one of Egypt's greatest rulers. Learn about the life, leadership, and achievements of Pharaoh Rameses through our creative storytelling and visual designs.",
  },

  {
    image: "Images/scroll-images/Rameses/pose-4.png",

    title: "PHARAOH RAMESES",

    text: "Step into the royal throne room of Pharaoh Rameses.",
  },

  {
    image: "Images/scroll-images/Rameses/pose-2.png",

    title: "SACRED KINGDOM",

    text: "Step into the royal world of Ancient Egypt.",
  },
  {
    image: "Images/scroll-images/Rameses/pose-5.png",

    title: "CREATIVE VISION",

    text: "See how our team brought Ancient Egypt to life using animation, graphic design, and web development.",
  },

  {
    image: "Images/scroll-images/Rameses/pose-6.png",

    title: "ART CHARACTERS POSE",

    text: "Experience the majestic throne hall where important decisions were made.",
  },
];

let index = 0;

let locked = false;

function changeSlide() {
  let img = document.getElementById("mainImage");

  let title = document.getElementById("title");

  let desc = document.getElementById("description");

  img.style.animation = "none";

  title.style.animation = "none";

  setTimeout(() => {
    img.src = slides[index].image;

    title.innerHTML = slides[index].title;

    desc.innerHTML = slides[index].text;

    img.style.animation = "imageShow .8s";

    title.style.animation = "textShow .8s";
  }, 50);

  document.getElementById("bar").style.width =
    ((index + 1) / slides.length) * 100 + "%";
}

window.addEventListener("wheel", (e) => {
  if (locked) return;

  locked = true;

  if (e.deltaY > 0) {
    index++;

    if (index >= slides.length) {
      index = 0;
    }
  } else {
    index--;

    if (index < 0) {
      index = slides.length - 1;
    }
  }

  changeSlide();

  setTimeout(() => {
    locked = false;
  }, 900);
});

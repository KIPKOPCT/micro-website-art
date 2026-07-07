// Highlight active nav link when clicked
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
  });
});

const dot = document.getElementById("dot");
let x = 0,
  y = 0;
let targetX = 0,
  targetY = 0;
let visible = false;

document.addEventListener("mousemove", (e) => {
  targetX = e.clientX;
  targetY = e.clientY;
  if (!visible) {
    dot.style.display = "block";
    visible = true;
  }
});

document.addEventListener("mouseleave", () => {
  dot.style.display = "none";
  visible = false;
});

// Smooth motion with easing
function animate() {
  x += (targetX - x) * 0.12;
  y += (targetY - y) * 0.12;
  dot.style.transform = `translate(${x - 30}px, ${y - 30}px)`; // center dot
  requestAnimationFrame(animate);
}
animate();

/*const pillar = document.getElementById("pillar");

const image = "images/book/front.jpg";

const slices = 200;
const radius = 100;

for (let i = 0; i < slices; i++) {
  const slice = document.createElement("div");
  slice.className = "slice";

  slice.style.backgroundImage = `url(${image})`;

  slice.style.backgroundSize = `${slices * 80}px 100%`;

  slice.style.backgroundPosition = `-${i * 80}px 0`;

  const angle = (360 / slices) * i;

  slice.style.transform = `rotateY(${angle}deg) translateZ(${radius}px)`;

  pillar.appendChild(slice);
}
const items = document.querySelectorAll(".item");

items.forEach((item) => {
  item.onclick = () => {
    items.forEach((i) => {
      i.classList.remove("active");
    });

    item.classList.add("active");
  };
});

/*Poster Button Scroll*/

//Scroll Animation

const slides = [
  {
    image: "Images/scroll-images/image_Pippit_202606292116.png",

    title: "GOODTIME<br>GEAR",

    text: "A capsule collection of apparel and accessories inspired by the Goodtime State’s hit TV show character.",
  },

  {
    image: "Images/scroll-images/image_Pippit_202606292116.png",

    title: "SUMMER<br>STYLE",

    text: "Premium clothing collection designed for modern street fashion.",
  },

  {
    image: "Images/scroll-images/image_Pippit_202607011022.png",

    title: "LIMITED<br>COLLECTION",

    text: "Exclusive designs made for people who love creative fashion.",
  },

  {
    image: "Images/scroll-images/image_Pippit_202607011021.png",

    title: "NEW<br>ARRIVAL",

    text: "Fresh looks with a unique style and modern identity.",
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

/**/

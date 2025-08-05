document.addEventListener("mousemove", (e) => {
  const follower = document.getElementById("cursor-follower");
  follower.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
});


function addMagnetEffect(el, strength = 20) {
  el.addEventListener("mousemove", (e) => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    el.style.transform = `translate(${x / strength}px, ${y / strength}px)`;
  });

  el.addEventListener("mouseleave", () => {
    el.style.transform = `translate(0px, 0px)`;
  });
}

// Apply the magnet effect after DOM is fully loaded
window.addEventListener("DOMContentLoaded", () => {
  const magnetIcon = document.querySelector(".magnet-icon");
  if (magnetIcon) {
    addMagnetEffect(magnetIcon);
  }
});

// Create the circle element
const circle = document.createElement("div");
circle.classList.add("hover-circle");
document.body.appendChild(circle);

// Select all h1 elements inside .heading
const items = document.querySelectorAll(".heading h1");

items.forEach((item) => {
  item.addEventListener("mouseenter", (e) => {
    const imgUrl = item.getAttribute("data-img");
    circle.style.backgroundImage = `url(${imgUrl})`;
    circle.style.opacity = 1;
  });

  item.addEventListener("mousemove", (e) => {
    circle.style.left = `${e.clientX}px`;
    circle.style.top = `${e.clientY}px`;
  });

  item.addEventListener("mouseleave", () => {
    circle.style.opacity = 0;
  });
});

src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js">
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"></script>


  gsap.registerPlugin(ScrollTrigger);

  gsap.to(".fimg", {
    scrollTrigger: {
      trigger: ".images",
      start: "top 80%",
      end: "top 30%",
      scrub: true,
      markers: false
    },
    y: 0,
    opacity: 1,
    stagger: 0.2,
    duration: 1,
    ease: "power2.out"
  });

gsap.registerPlugin(ScrollTrigger);

// Hide all images initially
gsap.set(".fimg", { autoAlpha: 0 });

// Select all text blocks
document.querySelectorAll(".fleftele").forEach((elem, index) => {
  ScrollTrigger.create({
    trigger: elem,
    start: "top center",
    end: "bottom center",
    onEnter: () => showImage(index),
    onEnterBack: () => showImage(index)
  });
});

function showImage(index) {
  // Fade out all
  gsap.to(".fimg", { autoAlpha: 0, duration: 0.5 });

  // Fade in only the one matching index
  const target = document.querySelector(`.fimg[data-index="${index}"]`);
  gsap.to(target, { autoAlpha: 1, duration: 0.5 });
}

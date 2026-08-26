/* CURSOR GLOW */

const glow = document.querySelector(".cursor-glow");

window.addEventListener("pointermove", (event) => {

  glow.style.left = event.clientX + "px";

  glow.style.top = event.clientY + "px";

});


/* SCROLL REVEAL */

const observer = new IntersectionObserver(

  (entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

      }

    });

  },

  {
    threshold: 0.12
  }

);


document
  .querySelectorAll(".reveal")
  .forEach((element) => {

    observer.observe(element);

  });


/* SMOOTH NAVIGATION */

document
  .querySelectorAll('a[href^="#"]')
  .forEach((link) => {

    link.addEventListener("click", function (event) {

      const target =
        document.querySelector(
          this.getAttribute("href")
        );

      if (target) {

        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth"
        });

      }

    });

  });
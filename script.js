
const images = document.querySelectorAll("img.lazy");
const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.getAttribute("data-src");
      img.onload = () => {
        img.classList.add("loaded"); 
      };
      obs.unobserve(img); 
    }
  });
});

images.forEach(img => {
  observer.observe(img);
});

document.getElementById("load-btn").addEventListener("click", () => {
  images.forEach(img => {
    if (!img.src) {
      img.src = img.getAttribute("data-src");
      img.onload = () => img.classList.add("loaded");
      observer.unobserve(img);
    }
  });
});

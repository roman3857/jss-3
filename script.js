const allimg = document.querySelectorAll("[data-big-size]");

const option = {
  rootMargin: "0px",
  threeshold: 0.5,
};

const onEntry = (entries, observer) => {
  entries.forEach((entry) => {
    const currentImg = entry.target;
    if (entry.isIntersecting) {
      const bigImgUrl = currentImg.dataset.bigSize;
      currentImg.src = bigImgUrl;
      observer.unobserve(currentImg);
    }
  });
};

const observer = new IntersectionObserver(onEntry, option);

allimg.forEach((photo) => {
  observer.observe(photo);
});

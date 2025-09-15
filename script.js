window.addEventListener("scroll", function() {
  const header = document.querySelector(".head-fix");

  if (window.scrollY > 200) {   // меняй "100" на нужное значение
    header.classList.add("active");
  } else {
    header.classList.remove("active");
  }
});


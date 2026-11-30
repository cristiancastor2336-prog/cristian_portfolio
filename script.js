const track = document.getElementById("projectTrack");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const slider = document.querySelector(".slider");

function updateArrows() {
    const tooWide = track.scrollWidth > track.clientWidth + 5;
    slider.classList.toggle("has-arrows", tooWide);

    prevBtn.classList.toggle("hidden", !tooWide);
    nextBtn.classList.toggle("hidden", !tooWide);

    prevBtn.disabled = track.scrollLeft <= 5;
    nextBtn.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 5;
}

function slide(direction) {
    const card = track.querySelector(".project");
    const step = card.offsetWidth + 24;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
}

prevBtn.addEventListener("click", function () { slide(-1); });
nextBtn.addEventListener("click", function () { slide(1); });

track.addEventListener("scroll", updateArrows);
window.addEventListener("resize", updateArrows);

updateArrows();

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".links");

menuBtn.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");
    menuBtn.textContent = isOpen ? "✕" : "☰";
    menuBtn.setAttribute("aria-expanded", isOpen);
});

navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuBtn.textContent = "☰";
        menuBtn.setAttribute("aria-expanded", "false");
    });
});
// Feature Card Animation

const cards = document.querySelectorAll(".feature-card");

cards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-15px) scale(1.03)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0) scale(1)";
  });
});

// Newsletter Button

const button = document.querySelector(".newsletter button");

button.addEventListener("click", () => {
  const input = document.querySelector(".newsletter input");

  if (input.value === "") {
    alert("Please enter your email.");
  } else {
    alert("Thank you for subscribing!");

    input.value = "";
  }
});

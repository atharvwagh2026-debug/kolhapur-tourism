const buttons = document.querySelectorAll(".filters button");
buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    buttons.forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    const type = button.dataset.filter;
    document.querySelectorAll(".card").forEach(function (card) {
      card.classList.toggle("hidden", type !== "all" && card.dataset.type !== type);
    });
  });
});

const form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("name").value;
    document.getElementById("reply").textContent = "Thank you, " + name + "! (Demo only, nothing was sent.)";
    form.reset();
  });
}

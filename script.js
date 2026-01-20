const gelas = document.querySelectorAll(".gelas");
let temp = "";

gelas.forEach((g) => {
  g.addEventListener("click", () => {
    if (temp === "" && !g.classList.contains("kosong")) {
      if (g.classList.contains("kopi")) temp = "kopi";
      if (g.classList.contains("teh")) temp = "teh";

      g.classList.remove("kopi", "teh");
      g.classList.add("kosong");
    } else if (temp !== "" && g.classList.contains("kosong")) {
      g.classList.remove("kosong");
      g.classList.add(temp);
      temp = "";
    }
  });
});

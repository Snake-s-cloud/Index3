function toggleText(botao) {

  let extra = botao.nextElementSibling;

  if (extra.style.display === "none") {

    extra.style.display = "block";

    botao.innerText = "Ler menos";

    extra.scrollIntoView({ behavior: "smooth", block: "start" });

  } else {

    extra.style.display = "none";

    botao.innerText = "Ler mais";

  }

}
function calcularTDEE() {
  const peso = parseFloat(document.getElementById("peso").value);
  const altura = parseFloat(document.getElementById("altura").value);
  const idade = parseInt(document.getElementById("idade").value);
  const sexo = document.getElementById("sexo").value;
  const fator = parseFloat(document.getElementById("atividade").value);

  if (!peso || !altura || !idade) {
    alert("Preencha todos os campos corretamente!");
    return;
  }

  let bmr;
  if (sexo === "male") {
    bmr = 10 * peso + 6.25 * altura - 5 * idade + 5;
  } else {
    bmr = 10 * peso + 6.25 * altura - 5 * idade - 161;
  }

  const tdee = bmr * fator;
  document.getElementById("resultado").innerHTML =
    "Seu TDEE é <strong>" + tdee.toFixed(2) + " kcal/dia</strong>";
}

function sumar() {
  let input = document.getElementById("numeros").value;
  let resultado = document.getElementById("resultado");

  let array = input.split(",").map(n => parseInt(n.trim()));

  let pares = 0;
  let impares = 0;

  for (let i = 0; i < array.length; i++) {
    if (array[i] % 2 === 0) {
      pares += array[i];
    } else {
      impares += array[i];
    }
  }

  resultado.textContent = `Pares: ${pares} | Impares: ${impares}`;
  resultado.className = "text-blue-700 bg-blue-100 p-4 rounded-xl text-center";
}
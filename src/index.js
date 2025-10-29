const texto = document.getElementById("texto");
const busqueda = document.getElementById("busqueda");
const reemplazo = document.getElementById("reemplazo");
const btnBuscar = document.getElementById("btnBuscar");
const btnReemplazar = document.getElementById("btnReemplazar");
const btnLimpiar = document.getElementById("btnLimpiar");
const resultado = document.getElementById("resultado");

// 🔍 BUSCAR
btnBuscar.addEventListener("click", () => {
  const textoVal = texto.value.trim();
  const buscar = busqueda.value.trim();

  if (buscar === "") {
    Swal.fire({
      icon: "error",
      title: "El programa falló sin éxito",
      text: "No pusiste nada para buscar",
      confirmButtonColor: "#d33"
    });
    resultado.innerHTML = "";
    return;
  }

  const regex = new RegExp(`(${buscar})`, "gi");
  const coincidencias = textoVal.match(regex);

  if (!coincidencias) {
    Swal.fire({
      icon: "error",
      title: "El programa falló sin éxito",
      text: "No se encontraron coincidencias",
      confirmButtonColor: "#d33"
    });
    resultado.innerHTML = "";
    return;
  }

  Swal.fire({
    icon: "success",
    title: "El programa falló correctamente",
    text: `Se encontraron ${coincidencias.length} coincidencias`,
    confirmButtonColor: "#00b4d8"
  });

  const textoMarcado = textoVal.replace(regex, '<span class="resaltado">$1</span>');
  resultado.innerHTML = textoMarcado;
});

// ✏️ REEMPLAZAR
btnReemplazar.addEventListener("click", () => {
  const textoVal = texto.value.trim();
  const buscar = busqueda.value.trim();
  const reemplazar = reemplazo.value.trim();

  if (buscar === "" || reemplazar === "") {
    Swal.fire({
      icon: "error",
      title: "El programa falló sin éxito",
      text: "Debes escribir qué buscar y con qué reemplazar",
      confirmButtonColor: "#d33"
    });
    return;
  }

  const regex = new RegExp(buscar, "gi");
  const coincidencias = textoVal.match(regex);

  if (!coincidencias) {
    Swal.fire({
      icon: "error",
      title: "El programa falló sin éxito",
      text: "No se encontraron coincidencias que reemplazar",
      confirmButtonColor: "#d33"
    });
    return;
  }

  // Reemplazar en el texto y actualizar el textarea también
  const nuevoTexto = textoVal.replace(regex, reemplazar);
  texto.value = nuevoTexto;

  Swal.fire({
    icon: "success",
    title: "Reemplazo exitoso",
    text: `Se reemplazaron ${coincidencias.length} coincidencias`,
    confirmButtonColor: "#00b4d8"
  });

  resultado.innerHTML = nuevoTexto.replace(
    new RegExp(reemplazar, "gi"),
    '<span class="resaltado">$&</span>'
  );
});

// 🧹 LIMPIAR
btnLimpiar.addEventListener("click", () => {
  texto.value = "";
  busqueda.value = "";
  reemplazo.value = "";
  resultado.innerHTML = "";
});

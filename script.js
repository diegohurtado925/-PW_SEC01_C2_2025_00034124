document.addEventListener("DOMContentLoaded", function () {
    //Funcion para seleccionar la imagen
    window.agregarImagen = function () {
        const opcion = prompt("¿Cómo quieres agregar la imagen?\n1 = Desde mi PC\n2 = Desde una URL");

        if (opcion === "1") {
            const fileInput = document.createElement("input");
            fileInput.type = "file";
            fileInput.accept = "image/*";

            fileInput.onchange = function () {
                const file = fileInput.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = function (e) {
                        mostrarImagen(e.target.result);
                    };
                    reader.readAsDataURL(file);
                }
            };

            fileInput.click();

        } else if (opcion === "2") {
            const url = prompt("Escribe la URL de la imagen:");
            if (url) {
                mostrarImagen(url);
            }
        } else {
            alert("Opción no válida. Escribe 1 o 2.");
        }
    }

    //Funcion para mostrar imagen
    window.mostrarImagen = function (src) {
        const contenedor = document.getElementById("contenedor-imagen");

        let img = contenedor.querySelector("img");
        if (!img) {
            img = document.createElement("img");
            contenedor.appendChild(img);
        }
        img.src = src;
        img.style.maxWidth = "200px";
        img.style.marginTop = "10px";
        img.style.borderRadius = "8px";
        img.style.border = "2px solid #ddd";
    }
    //Funcion para cambiar color y font
    window.cambiarColor = function () {
        const subtitulo = document.getElementById("tittle");
        const texto = document.getElementById("texto-descripcion");
        const colorPicker = document.getElementById("colorPicker");

        colorPicker.click();


        colorPicker.oninput = function () {
            const color = colorPicker.value;
            subtitulo.style.color = color;

            // Cambiamos también la fuente
            subtitulo.style.fontFamily = "Arial, sans-serif";
            texto.style.fontFamily = "Arial, sans-serif";
        };
    };


    //Funcion para cambiar titulo de la pagina <header>
    window.cambiarTitulo = function () {
        const nuevoTitulo = prompt("Introduce el nuevo título:");
        if (nuevoTitulo) {
            document.querySelector("#header h1").textContent = nuevoTitulo;
        }
    }
    //Funcion para ordenar columnas como filas y viceversa
    window.ordenarColumnas = function () {
        const bookContentContainer = document.getElementById("content2");

        if (bookContentContainer.style.display === "block") {
            bookContentContainer.style.display = "flex";
        } else {
            bookContentContainer.style.display = "block";
        }
    };

});


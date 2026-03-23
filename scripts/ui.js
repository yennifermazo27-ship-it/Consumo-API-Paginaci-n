import { getState, setState } from "./state.js";
import { loadProducts } from "./service.js";


export function renderProducts() {
    const products = getState("products");
    const contenedor = document.getElementById("resultado");

    contenedor.innerHTML = "";

    products.forEach(p => {
        const div = document.createElement("div");
        div.classList.add("card");

        div.innerHTML = `
            <img src="${p.thumbnail}">
            <h3>${p.title}</h3>
            <p>Precio: $${p.price}</p>
            <p>Stock: ${p.stock}</p>
        `;

        contenedor.appendChild(div);
    });
}

export function renderInfo() {
    const page = getState("page");
    const limit = getState("limit");
    const total = getState("total");

    const totalPages = Math.ceil(total / limit);

    document.getElementById("info").textContent =
        `Página ${page + 1} de ${totalPages}`;
}

export function renderPagination() {
    const contenedor = document.getElementById("paginacion");
    contenedor.innerHTML = "";

    const page = getState("page");
    const total = getState("total");
    const limit = getState("limit");

    const totalPages = Math.ceil(total / limit);

    const btnInicio = document.createElement("button");
    btnInicio.textContent = "<<";
    btnInicio.addEventListener("click", async () => {
        setState("page", 0);
        await loadProducts();
        renderProducts();
        renderInfo();
        renderPagination();
    });
    contenedor.appendChild(btnInicio);

    let inicio = Math.max(0, page - 2);
    let fin = Math.min(totalPages, inicio + 5);

    for (let i = inicio; i < fin; i++) {
        const btn = document.createElement("button");
        btn.textContent = i + 1;

        if (i === page) {
            btn.classList.add("activa");
        }

        btn.addEventListener("click", async () => {
            setState("page", i);
            await loadProducts();
            renderProducts();
            renderInfo();
            renderPagination();
        });

        contenedor.appendChild(btn);
    }

    const btnFinal = document.createElement("button");
    btnFinal.textContent = ">>";
    btnFinal.addEventListener("click", async () => {
        setState("page", totalPages - 1);
        await loadProducts();
        renderProducts();
        renderInfo();
        renderPagination();
    });
    contenedor.appendChild(btnFinal);
}
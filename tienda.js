// Función para simular la API
function getProducts() {
    return new Promise((resolve) => {
        setTimeout(() => {
            const productList = [
                { id: 101, name: "mAcBook PrO", price: 2500, inStock: true },
                { id: 102, name: "iPhOnE 15", price: 1200, inStock: false },
                { id: 103, name: "AirPods mAx", price: 500, inStock: true },
                { id: 104, name: "iPad AiR", price: 800, inStock: true },
                { id: 105, name: "ApPle WaTcH", price: 400, inStock: false }
            ];
            resolve(productList);
        }, 2000);
    });
}

// Función asíncronica 
async function initInventory() {
    const inventoryContainer = document.getElementById("inventory-container");
    inventoryContainer.textContent = "Cargando productos...";

    try {
        const rawData = await getProducts();
        inventoryContainer.innerHTML = ""; 

        // Normalización de datos (letras en minúsculas + 15% de impuesto)
        const normalizedInventory = rawData.map(item => {
            return {
                ...item,
                name: item.name.toLowerCase(),
                finalPrice: item.price * 1.15 
            };
        });

        // Productos de renderizado
        normalizedInventory.forEach(product => {
            const productRow = document.createElement("div");

            const productInfo = document.createElement("span");
            productInfo.textContent = `${product.name} | Precio con IVA: $${product.finalPrice} | Disponible: ${product.inStock} `;

            const buyButton = document.createElement("button");
            buyButton.textContent = "Comprar";

            // Evento de click para comprar el producto
            buyButton.onclick = () => {
                product.inStock = false;
                productInfo.textContent = `${product.name} | Precio con IVA: $${product.finalPrice} | Disponible: false - COMPRADO ✅`;
                buyButton.disabled = true;
            };

            productRow.appendChild(productInfo);
            productRow.appendChild(buyButton);
            inventoryContainer.appendChild(productRow);
        });

    } catch (error) {
        inventoryContainer.textContent = "Error al cargar el inventario.";
        console.error(error);
    }
}

initInventory();
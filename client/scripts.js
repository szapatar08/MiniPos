const API_URL = "http://localhost:3000/cart";

async function addProduct() {
    const name = document.getElementById("name").value;
    const price = parseFloat(document.getElementById("price").value);
    const quantity = parseInt(document.getElementById("quantity").value);

    await fetch(`${API_URL}/add`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, price, quantity })
    });

    loadCart();
}

async function removeProduct(index) {
    await fetch(`${API_URL}/remove/${index}`, {
        method: "DELETE"
    });

    loadCart();
}

async function loadCart() {
    const code = document.getElementById("discountCode").value;

    const response = await fetch(`${API_URL}?code=${code}`);
    const result = await response.json();

    const data = result.data;

    renderCart(data.products);
    renderTotals(data);
}

function renderCart(products) {
    const tbody = document.getElementById("cartBody");
    tbody.innerHTML = "";

    products.forEach((p, index) => {
        const row = `
            <tr>
                <td>${p.name}</td>
                <td>${p.price}</td>
                <td>${p.quantity}</td>
                <td>${p.subtotal}</td>
                <td>
                    <button onclick="removeProduct(${index})">❌</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

function renderTotals(data) {
    document.getElementById("subtotal").innerText = data.subtotal;
    document.getElementById("iva").innerText = data.iva;
    document.getElementById("discount").innerText = data.discount;
    document.getElementById("total").innerText = data.total;
}

// Load initial cart
loadCart();
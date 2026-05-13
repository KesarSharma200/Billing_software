let products = JSON.parse(localStorage.getItem("products")) || [];
let sales = JSON.parse(localStorage.getItem("sales")) || [];

function saveData() {
    localStorage.setItem("products", JSON.stringify(products));
    localStorage.setItem("sales", JSON.stringify(sales));
}

function loadData() {
    products = JSON.parse(localStorage.getItem("products")) || [];
    sales = JSON.parse(localStorage.getItem("sales")) || [];
}

function addOrUpdateProduct() {
    let id = document.getElementById("pid").value;
    let name = document.getElementById("pname").value;
    let price = parseFloat(document.getElementById("pprice").value);
    let qty = parseInt(document.getElementById("pqty").value);

    let existing = products.find(p => p.id == id);

    if (existing) {
        existing.qty += qty;
        existing.price = price;
        alert("Stock Updated");
    } else {
        products.push({ id, name, price, qty });
        alert("Product Added");
    }

    saveData();
}

function findProduct() {
    let id = document.getElementById("searchId").value;
    let product = products.find(p => p.id == id);

    if (!product) {
        document.getElementById("searchResult").innerHTML = "Product Not Found";
        return;
    }

    document.getElementById("searchResult").innerHTML =
        `Name: ${product.name}<br>
         Price: ₹${product.price}<br>
         Quantity Available: ${product.qty}`;
}

function sellProduct() {
    let id = document.getElementById("billId").value;
    let qty = parseInt(document.getElementById("billQty").value);
    let payment = document.getElementById("paymentMode").value;

    let product = products.find(p => p.id == id);

    if (!product) {
        alert("Product Not Found");
        return;
    }

    if (product.qty < qty) {
        alert("Product Not Available / Insufficient Stock");
        return;
    }

    let total = product.price * qty;
    product.qty -= qty;

    let sale = {
        id,
        name: product.name,
        qty,
        total,
        payment,
        date: new Date().toISOString().split("T")[0]
    };

    sales.push(sale);
    saveData();

    document.getElementById("billOutput").innerHTML =
        `<h3>Sales Receipt</h3>
         Product: ${product.name}<br>
         Quantity: ${qty}<br>
         Total: ₹${total}<br>
         Payment: ${payment}<br>
         Date: ${sale.date}`;
}

function showDailySales() {
    let today = new Date().toISOString().split("T")[0];
    let daily = sales.filter(s => s.date === today);
    let total = daily.reduce((sum, s) => sum + s.total, 0);

    document.getElementById("reportBox").innerHTML =
        `Today's Sales: ₹${total}`;
}

function showTotalSales() {
    let total = sales.reduce((sum, s) => sum + s.total, 0);
    document.getElementById("reportBox").innerHTML =
        `Total Sales: ₹${total}`;
}

function dateWiseSales() {
    let date = document.getElementById("dateSearch").value;
    let filtered = sales.filter(s => s.date === date);
    let total = filtered.reduce((sum, s) => sum + s.total, 0);

    document.getElementById("reportBox").innerHTML =
        `Sales on ${date}: ₹${total}`;
}
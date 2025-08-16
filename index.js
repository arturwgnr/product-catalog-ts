//docs
var button = document.getElementById("addBtn");
var productName = document.getElementById("name");
var productPrice = document.getElementById("price");
var productCategory = document.getElementById("category");
var productStatus = document.getElementById("status");
var ul = document.getElementById("productList");
var price = document.getElementById('finalPrice');
//code
var newProduct = {
    id: crypto.randomUUID(),
    name: 'Laptop',
    category: 'eletronic',
    status: "available",
    price: 1200,
};
var products = [];
products.push(newProduct);
console.log(products);
button === null || button === void 0 ? void 0 : button.addEventListener('click', function () {
    if (!productName)
        return;
    if (!productCategory)
        return;
    var name = productName.value.trim();
    var price = Number(productPrice.value.trim());
    var category = productCategory.value;
    var status = productStatus.value;
    var newProduct = {
        id: crypto.randomUUID(),
        name: name,
        category: category,
        status: status,
        price: price,
    };
    productName.value = '';
    productPrice.value = '';
    productCategory.value = '';
    productStatus.value = '';
    console.log(newProduct);
    console.log(products);
    addProduct(newProduct);
});
function addProduct(newProduct) {
    products.push(newProduct);
    localStorage.setItem('savedProducts', JSON.stringify(products));
    renderProduct();
    console.log(products);
}
function renderProduct() {
    ul.innerHTML = '';
    var updatedProducts = JSON.parse(localStorage.getItem('savedProducts') || "[]");
    updatedProducts.forEach(function (product) {
        var li = document.createElement('li');
        var deleteButton = document.createElement('button');
        deleteButton.classList = 'delete-button';
        li.classList = 'products-list';
        li.textContent = product.name + ' - ' + (product.category.charAt(0).toUpperCase() + product.category.slice(1));
        deleteButton.textContent = 'x';
        deleteButton.addEventListener('click', function () {
            var savedProducts = JSON.parse(localStorage.getItem('savedProducts') || "[]");
            savedProducts = savedProducts.filter(function (p) { return p.id !== product.id; });
            localStorage.setItem('savedProducts', JSON.stringify(savedProducts));
            renderProduct();
        });
        ul === null || ul === void 0 ? void 0 : ul.append(li);
        li === null || li === void 0 ? void 0 : li.append(deleteButton);
    });
    var total = 0;
    updatedProducts.forEach(function (product) {
        total += product.price;
    });
    price.textContent = "Total Inventory: ".concat(total.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' }));
    price.classList = 'price-tag';
    ul === null || ul === void 0 ? void 0 : ul.append(price);
}
renderProduct();

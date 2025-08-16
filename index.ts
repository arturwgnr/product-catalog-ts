//docs
const button = document.getElementById("addBtn") as HTMLButtonElement;
const productName = document.getElementById("name") as HTMLInputElement;
const productPrice = document.getElementById("price") as HTMLInputElement;
const productCategory = document.getElementById("category") as HTMLSelectElement;
const productStatus = document.getElementById("status") as HTMLSelectElement;
const ul = document.getElementById("productList") as HTMLUListElement;
const price = document.getElementById('finalPrice')  as HTMLUListElement;


//types: An nickname/tag for something 
type ProductStatus = "available" | "out-of-stock" | "last-units";
type ProductCategory = "eletronic" | "clothing" | "books";

//interface: An model for an object and its properties
interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  status: ProductStatus;
  price: number;
}

//code
const newProduct: Product = {
  id: crypto.randomUUID(),
  name: 'Laptop',
  category: 'eletronic',
  status: "available",
  price: 1200,
}

const products: Product[] = [
  
]

products.push(newProduct);

console.log(products)

button?.addEventListener('click', () => {
  if(!productName ) return;
  if(!productCategory) return;

  const name = productName.value.trim();
  const price = Number(productPrice.value.trim());
  const category = productCategory.value  as ProductCategory;
  const status = productStatus.value as ProductStatus;

  const newProduct: Product = {
    id: crypto.randomUUID(),
    name: name,
    category: category,
    status: status,
    price: price,
  }


  productName.value = '';
  productPrice.value = '';
  productCategory.value = '';
  productStatus.value = '';
  console.log(newProduct)
  console.log(products)

 addProduct(newProduct);

})

function addProduct(newProduct: Product) {
  products.push(newProduct);

 localStorage.setItem('savedProducts', JSON.stringify(products))

   renderProduct()
  console.log(products)
}



function renderProduct() {
  ul.innerHTML = '';

  const updatedProducts = JSON.parse(localStorage.getItem('savedProducts') || "[]");

  updatedProducts.forEach((product) => {
    const li = document.createElement('li');
    const deleteButton =  document.createElement('button');

    deleteButton.classList = 'delete-button'
    li.classList = 'products-list';

   li.textContent = product.name + ' - ' + (product.category.charAt(0).toUpperCase() + product.category.slice(1));
   deleteButton.textContent = 'x'

   deleteButton.addEventListener('click', () => {

  let savedProducts: Product[] = JSON.parse(localStorage.getItem('savedProducts') || "[]");
  
  savedProducts = savedProducts.filter(p => p.id !== product.id);
  
  localStorage.setItem('savedProducts', JSON.stringify(savedProducts));

  renderProduct();

    
   })

   ul?.append(li)
   li?.append(deleteButton);

  })
  
  let total = 0;
  updatedProducts.forEach((product) => {
  total += product.price
  })

  price.textContent = `Total Inventory: ${total.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })}`;

  price.classList = 'price-tag'

    ul?.append(price)
}

renderProduct();

export default function makeProductCard ({name,description,price,available,onSale}){
    
    const productarticle = document.createElement('article')
    productarticle.classList.add('article')
    const productName = document.createElement('h2')
    productName.textContent = name 

    const productDescription = document.createElement('p')
    productDescription.textContent = description
    const productPrice = document.createElement('p')
    productPrice.textContent = `Цена: ${price} кредитов`
     const productAvailible = document.createElement('p')
    productAvailible.textContent = `Наличие: ${available ? 'Да' : 'Нет'}`


    const onSaleEl = document.createElement('p');
    onSaleEl.textContent = `Распродажа: ${onSale ? 'Да' : 'Нет'}`;
  
    productarticle.append(productName,productDescription,productPrice,productAvailible,onSaleEl)
    return productarticle
}
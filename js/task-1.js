'use strict';

const categories = document.querySelector('#categories');
const items = categories.querySelectorAll('.item');
console.log(`Number of categories: ${items.length}`);

items.forEach(element => {
 
  const title = element.querySelector('h2').innerHTML;
  const itemsLength = element.querySelectorAll('li').length;

  console.log(`category: ${title}`);
  console.log(`elements: ${itemsLength}`);
  
});
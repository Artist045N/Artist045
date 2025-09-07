// Filter gallery items by category
function filterSelection(category) {
  let items = document.getElementsByClassName('column');
  for (let i = 0; i < items.length; i++) {
    if (category === 'all' || items[i].classList.contains(category)) {
      items[i].style.display = 'block';
    } else {
      items[i].style.display = 'none';
    }
  }
  // Highlight active button
  let btns = document.querySelectorAll('#filterNav button');
  btns.forEach(b => b.classList.remove('active'));
  event.target.classList.add('active');
}
// Show all on page load
filterSelection('all');

// Buy button handler
function buyArt(name, price) {
  alert("You have chosen \"" + name + "\" priced at $" + price + ". Thank you!");
}

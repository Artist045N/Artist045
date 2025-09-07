<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Artsy Studio Portfolio</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="STYLE1.css">
</head>
<body>

<header>
  <h1>Artsy Studio</h1>
  <div id="studio-info">
    123 Art Lane, Creativia<br>
    (555) 123-4567 · email@artsy.com
  </div>
</header>

<nav id="filterNav">
  <button class="active" onclick="filterSelection('all')">All</button>
  <button onclick="filterSelection('portraits')">Portraits</button>
  <button onclick="filterSelection('abstract')">Abstract</button>
  <button onclick="filterSelection('monochrome')">Monochrome</button>
  <button onclick="filterSelection('seascapes')">Seascapes</button>
  <button onclick="filterSelection('landscapes')">Landscapes</button>
  <button onclick="filterSelection('colorful')">Color Riot</button>
</nav>

<section class="about">
  <img src="https://via.placeholder.com/150?text=Artist" alt="Artist Photo">
  <h2>About the Artist</h2>
  <p>Hello! I’m Jane Doe, a mixed-media artist specializing in vibrant portraits and abstract landscapes. I blend pencil and paint to explore color and form. Welcome to my online portfolio – each piece is a labor of love, and I hope you enjoy browsing my art.</p>
</section>

<div class="gallery" id="artGallery">
  <!-- Example artworks -->
  <div class="column portraits">
    <div class="art-info">
      <img src="https://via.placeholder.com/400x300?text=Portrait+Art" alt="Pencil Portrait">
      <h4>Pencil Portrait</h4>
      <p>$150</p>
      <button onclick="buyArt('Pencil Portrait', 150)">Buy Now</button>
    </div>
  </div>

  <div class="column abstract">
    <div class="art-info">
      <img src="https://via.placeholder.com/400x300?text=Abstract+Art" alt="Abstract Painting">
      <h4>Colorful Abstract</h4>
      <p>$200</p>
      <button onclick="buyArt('Colorful Abstract', 200)">Buy Now</button>
    </div>
  </div>

  <div class="column landscapes">
    <div class="art-info">
      <img src="https://via.placeholder.com/400x300?text=Landscape+Art" alt="Landscape Painting">
      <h4>Mountain View</h4>
      <p class="sold">Sold</p>
      <button disabled>Buy Now</button>
    </div>
  </div>
</div>

<footer>
  &copy; 2025 Artsy Studio. All artwork &copy; Artist Name. Contact: email@artsy.com
</footer>

<script src="SCRIPT1.js"></script>
</body>
</html>

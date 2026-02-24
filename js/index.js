// Product Details Page JavaScript

// Image Gallery
function changeImage(imageUrl) {
  const mainImage = document.getElementById('main-image');
  mainImage.src = imageUrl;
  
  // Update thumbnail borders
  const thumbnails = document.querySelectorAll('.grid button');
  thumbnails.forEach(thumb => {
    const img = thumb.querySelector('img');
    if (img && img.src === imageUrl) {
      thumb.classList.remove('border-transparent');
      thumb.classList.add('border-blue-500');
    } else {
      thumb.classList.remove('border-blue-500');
      thumb.classList.add('border-transparent');
    }
  });
}

// Color Selection
function selectColor(color) {
  const colorButtons = document.querySelectorAll('.flex.space-x-2 button');
  colorButtons.forEach(button => {
    button.classList.remove('ring-2', 'ring-offset-2');
  });
  
  event.target.classList.add('ring-2', 'ring-offset-2');
  
  // Update images based on color
  updateImagesForColor(color);
}

// Size Selection
function selectSize(size) {
  const sizeButtons = document.querySelectorAll('.grid button');
  sizeButtons.forEach(button => {
    if (button.textContent === size) {
      button.classList.remove('border-gray-300');
      button.classList.add('border-blue-500', 'bg-blue-50');
    } else {
      button.classList.remove('border-blue-500', 'bg-blue-50');
      button.classList.add('border-gray-300');
    }
  });
}

// Quantity Controls
function decreaseQuantity() {
  const quantityInput = document.getElementById('quantity');
  const currentValue = parseInt(quantityInput.value);
  if (currentValue > 1) {
    quantityInput.value = currentValue - 1;
  }
}

function increaseQuantity() {
  const quantityInput = document.getElementById('quantity');
  const currentValue = parseInt(quantityInput.value);
  quantityInput.value = currentValue + 1;
}

// Update images based on selected color
function updateImagesForColor(color) {
  // This would typically fetch different images based on color
  // For now, we'll use the same images but in a real app, you'd have different image URLs
  const imageUrls = [
    `https://vaqybtnqyonvlwtskzmv.supabase.co/storage/v1/object/public/e-commerce-track-images/autumnal-knitwear/autumnal-knitwear-1.jpg`,
    `https://vaqybtnqyonvlwtskzmv.supabase.co/storage/v1/object/public/e-commerce-track-images/autumnal-knitwear/autumnal-knitwear-2.jpg`,
    `https://vaqybtnqyonvlwtskzmv.supabase.co/storage/v1/object/public/e-commerce-track-images/autumnal-knitwear/autumnal-knitwear-3.jpg`,
    `https://vaqybtnqyonvlwtskzmv.supabase.co/storage/v1/object/public/e-commerce-track-images/autumnal-knitwear/autumnal-knitwear-1.jpg`
  ];
  
  // Update main image
  changeImage(imageUrls[0]);
  
  // Update thumbnails
  const thumbnailButtons = document.querySelectorAll('.grid button');
  thumbnailButtons.forEach((button, index) => {
    const img = button.querySelector('img');
    if (img && imageUrls[index]) {
      img.src = imageUrls[index];
      button.onclick = () => changeImage(imageUrls[index]);
    }
  });
}

// Add to Cart functionality
document.addEventListener('DOMContentLoaded', function() {
  const addToCartButton = document.querySelector('.bg-blue-600');
  if (addToCartButton) {
    addToCartButton.addEventListener('click', function() {
      const selectedColor = document.querySelector('.flex.space-x-2 button.ring-2');
      const selectedSize = document.querySelector('.grid button.border-blue-500');
      const quantity = document.getElementById('quantity').value;
      
      if (!selectedColor) {
        alert('Please select a color');
        return;
      }
      
      if (!selectedSize) {
        alert('Please select a size');
        return;
      }
      
      // Simulate adding to cart
      this.textContent = 'Added to Cart!';
      this.classList.remove('bg-blue-600', 'hover:bg-blue-700');
      this.classList.add('bg-green-600');
      
      setTimeout(() => {
        this.textContent = 'Add to Cart';
        this.classList.remove('bg-green-600');
        this.classList.add('bg-blue-600', 'hover:bg-blue-700');
      }, 2000);
      
      console.log('Added to cart:', {
        product: 'Autumnal Knitwear',
        color: selectedColor.classList.contains('bg-blue-600') ? 'blue' : 'brown',
        size: selectedSize.textContent,
        quantity: quantity
      });
    });
  }
  
  // Mobile menu toggle (if needed)
  const mobileMenuButton = document.createElement('button');
  mobileMenuButton.className = 'md:hidden p-2 text-gray-600 hover:text-gray-900';
  mobileMenuButton.innerHTML = `
    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
    </svg>
  `;
  
  const header = document.querySelector('header .flex');
  if (header && window.innerWidth < 768) {
    header.insertBefore(mobileMenuButton, header.firstChild);
  }
});

// Smooth scroll for any anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

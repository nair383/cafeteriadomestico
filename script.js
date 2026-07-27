// Estado del carrito
let cartCount = 0;
const cartBadge = document.getElementById('cartCount');

function updateCart(amount = 1) {
    cartCount += amount;
    cartBadge.textContent = cartCount;
    
    // Pequeña animación visual al agregar
    cartBadge.style.transform = 'scale(1.3)';
    setTimeout(() => {
        cartBadge.style.transform = 'scale(1)';
    }, 200);
}

// 1. Lógica del Widget Interactivo (Arma tu café)
const baseChips = document.querySelectorAll('[data-group="base"] .chip');
const milkChips = document.querySelectorAll('[data-group="milk"] .chip');
const priceDisplay = document.getElementById('customPrice');
const addCustomToCartBtn = document.getElementById('addCustomToCart');

let currentBasePrice = 2300;
let currentMilkPrice = 0;
let currentSelection = { base: 'Espresso', milk: 'Entera' };

function updateCustomPrice() {
    let total = currentBasePrice + currentMilkPrice;
    priceDisplay.textContent = `$${total.toLocaleString('es-CL')}`;
}

baseChips.forEach(chip => {
    chip.addEventListener('click', () => {
        baseChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        currentBasePrice = parseFloat(chip.getAttribute('data-price'));
        currentSelection.base = chip.getAttribute('data-val');
        updateCustomPrice();
    });
});

milkChips.forEach(chip => {
    chip.addEventListener('click', () => {
        milkChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        currentMilkPrice = parseFloat(chip.getAttribute('data-price'));
        currentSelection.milk = chip.getAttribute('data-val');
        updateCustomPrice();
    });
});

addCustomToCartBtn.addEventListener('click', () => {
    updateCart(1);
    alert(`¡Café personalizado añadido!\nBase: ${currentSelection.base} con leche ${currentSelection.milk}`);
});


// 2. Lógica de Filtros del Menú
const tabButtons = document.querySelectorAll('.tab-btn');
const menuItems = document.querySelectorAll('.menu-item');

tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const category = btn.getAttribute('data-category');
        
        menuItems.forEach(item => {
            if (category === 'all' || item.getAttribute('data-category') === category) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
    });
});


// 3. Botones de Agregar en el Menú regular
const addButtons = document.querySelectorAll('.btn-add');
addButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const itemCard = e.target.closest('.menu-item');
        const itemName = itemCard.getAttribute('data-name');
        updateCart(1);
        
        // Efecto visual sutil en el botón
        button.style.backgroundColor = 'var(--accent)';
        button.style.color = 'white';
        setTimeout(() => {
            button.style.backgroundColor = '';
            button.style.color = '';
        }, 300);
    });
});
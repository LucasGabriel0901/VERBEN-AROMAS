document.addEventListener('DOMContentLoaded', () => {
    
    // Funcionalidade do Menu Mobile (Hambúrguer)
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navbar = document.getElementById('navbar');
    const navLinks = navbar.querySelectorAll('a');

    // Função para alternar o ícone e mostrar/esconder o menu
    function toggleMenu() {
        navbar.classList.toggle('show');
        const icon = mobileMenuBtn.querySelector('i');
        
        if (navbar.classList.contains('show')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    }

    // Evento de clique no botão hambúrguer
    if (mobileMenuBtn && navbar) {
        mobileMenuBtn.addEventListener('click', toggleMenu);
    }

    // NOVIDADE: Fecha o menu automaticamente quando clica em um link (no celular)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbar.classList.contains('show')) {
                toggleMenu();
            }
            
            // Gerencia qual link está "ativo" (verde)
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // Simulação comercial elegante do Botão de Carrinho
    const addCartButtons = document.querySelectorAll('.btn-add-cart');
    
    addCartButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const productCard = e.target.closest('.product-card');
            const productName = productCard.querySelector('h3').innerText;
            const productPrice = productCard.querySelector('.price').innerText;
            
            // Um alerta mais focado em vendas para a demonstração
            alert(`✅ ${productName} adicionado ao carrinho!\nValor: ${productPrice}\n\n(Aviso: Esta é uma simulação de compra)`);
        });
    });

});
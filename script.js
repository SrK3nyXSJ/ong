document.addEventListener('DOMContentLoaded', () => {
    
    // Modal de Doação
    const modal = document.getElementById('modal-donation');
    const btnConfirm = document.getElementById('btn-confirm');
    const pixArea = document.getElementById('pix-area');

    // Abre o modal de qualquer botão de doação
    document.querySelectorAll('.trigger-donation').forEach(btn => {
        btn.onclick = () => {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
            document.getElementById('mobile-menu-screen').classList.remove('active');
        };
    });

    // Fecha o modal
    document.getElementById('modal-close').onclick = () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
        pixArea.style.display = 'none';
        btnConfirm.style.display = 'block';
    };

    // Menu Mobile
    const menuScreen = document.getElementById('mobile-menu-screen');
    document.getElementById('menu-open').onclick = () => menuScreen.classList.add('active');
    document.getElementById('menu-close').onclick = () => menuScreen.classList.remove('active');

    // Seleção de valores no Modal
    const valBtns = document.querySelectorAll('.val-btn');
    valBtns.forEach(btn => {
        btn.onclick = () => {
            valBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        };
    });

    // Fluxo de Confirmação Pix
    btnConfirm.onclick = () => {
        btnConfirm.style.display = 'none';
        pixArea.style.display = 'block';
    };

    // Animação dos Contadores de Impacto
    const animate = (id, target) => {
        let current = 0;
        const speed = target / 100;
        const timer = setInterval(() => {
            current += speed;
            if (current >= target) {
                document.getElementById(id).innerText = Math.floor(target).toLocaleString() + (id === 'invest-cont' ? 'M' : '+');
                clearInterval(timer);
            } else {
                document.getElementById(id).innerText = Math.floor(current).toLocaleString();
            }
        }, 20);
    };

    // Ativa animação ao chegar na seção
    let started = false;
    window.onscroll = () => {
        const sect = document.getElementById('transparencia');
        if (sect && sect.getBoundingClientRect().top < window.innerHeight && !started) {
            animate('vidas-cont', 50000);
            animate('proj-cont', 120);
            animate('invest-cont', 15);
            started = true;
        }
    };
});
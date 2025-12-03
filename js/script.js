// ===========================================
// 1. Lógica do Modal de Login/Criação de Conta (CORRIGIDA)
// ===========================================

const loginModal = document.getElementById('login-modal');
// Seleciona TODOS os links que possuem a classe 'button-cta'
const ctaButtons = document.querySelectorAll('.button-cta');
const closeModalButton = document.querySelector('.close-btn');

/**
 * Função para percorrer todos os botões CTA e anexar o evento de clique 
 * APENAS nos botões que dizem "Criar Conta".
 */
ctaButtons.forEach(button => {
    // Usa .textContent.trim() para pegar o texto exato e remover espaços extras
    if (button.textContent.trim() === 'Criar Conta') {
        button.addEventListener('click', (event) => {
            // Impede a navegação padrão
            event.preventDefault(); 
            // Abre o modal
            loginModal.style.display = 'block';
        });
    }
    // O botão "Ver Cursos" será ignorado por este loop.
});

// Fechar Modal no 'X'
closeModalButton.addEventListener('click', () => {
    loginModal.style.display = 'none';
});

// Fechar Modal ao clicar fora
window.addEventListener('click', (event) => {
    if (event.target === loginModal) {
        loginModal.style.display = 'none';
    }
});

// ... [O restante do seu script.js, como a lógica de Cursos e Scroll, permanece inalterado] ...


// ===========================================
// 2. Mensagem "Em Breve" para Botões de Curso
// ===========================================

// Seleciona todos os botões 'Acessar' dentro dos cartões de curso
const cursoButtons = document.querySelectorAll('.btn-card');

/**
 * Função para exibir um alerta "Em Breve" ao clicar no botão do curso.
 */
cursoButtons.forEach(button => {
    button.addEventListener('click', (event) => {
        // Impede que o link navegue para #
        event.preventDefault(); 
        
        // Exibe o alerta
        alert("Este curso estará disponível em breve! Acompanhe as novidades da Code TI.");
    });
});


// ===========================================
// 3. Efeito de Rolagem na Navbar
// ===========================================

const navbar = document.querySelector('.navbar');

/**
 * Função que adiciona ou remove a classe 'scrolled' na navbar 
 * com base na posição vertical da rolagem.
 */
function toggleNavbarScroll() {
    // Se a página foi rolada mais de 50 pixels
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// Adiciona o ouvinte de evento para a rolagem da janela
window.addEventListener('scroll', toggleNavbarScroll);


// ===========================================
// 4. Lógica de Fechamento do Menu Mobile
// ===========================================

const navCheckbox = document.getElementById('nav-toggle-checkbox');
const navLinks = document.querySelectorAll('.nav-list a');

/**
 * Fecha o menu mobile quando um link é clicado (útil para navegação).
 */
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        // Verifica se a largura da tela é menor ou igual a 768px (padrão mobile no CSS)
        if (window.innerWidth <= 768) {
            // Desmarca o checkbox para fechar o menu via CSS
            navCheckbox.checked = false; 
        }
    });
});
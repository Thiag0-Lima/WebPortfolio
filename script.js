document.addEventListener('DOMContentLoaded', () => {
    
    //  VALIDAÇÃO DO FORMULÁRIO DE CONTATO
    // ============================================
    
    const contactForm = document.getElementById('contact-form');
    const messageStatus = document.getElementById('message-status');

    if (contactForm && messageStatus) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            let isValid = true;
            
            // Limpa mensagens de erro anteriores
            document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
            messageStatus.style.display = 'none';
            messageStatus.classList.remove('success-message');

            // Recepção dos valores dos campos
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();

            // Validação do Nome
            if (name.length < 2) {
                document.getElementById('name-error').textContent = 'O nome deve ter pelo menos 2 caracteres.';
                isValid = false;
            }

            // Validação do E-mail
            if (!validateEmail(email)) {
                document.getElementById('email-error').textContent = 'Por favor, insira um e-mail válido.';
                isValid = false;
            }

            // Validação do Assunto
            if (subject.length < 5) {
                document.getElementById('subject-error').textContent = 'O assunto deve ter pelo menos 5 caracteres.';
                isValid = false;
            }

            // Validação da Mensagem
            if (message.length < 10) {
                document.getElementById('message-error').textContent = 'A mensagem deve ter pelo menos 10 caracteres.';
                isValid = false;
            }

            // Exibe resultado da validação
            if (isValid) {
                messageStatus.textContent = '✓ Mensagem enviada com sucesso! (Simulação - Função de envio não implementada, ainda :D)';
                messageStatus.classList.add('success-message');
                messageStatus.style.display = 'block';
                contactForm.reset();
                
                // Esconde a mensagem após 5 segundos
                setTimeout(() => {
                    messageStatus.style.display = 'none';
                }, 5000);
            } else {
                messageStatus.textContent = '✗ Por favor, corrija os erros acima.';
                messageStatus.style.display = 'block';
                messageStatus.style.color = '#e74c3c';
                messageStatus.style.backgroundColor = '#fadbd8';
                messageStatus.style.border = '2px solid #e74c3c';
            }
        });
    }

    // Função auxiliar para validar e-mail, incluindo regex(Tive que olhar tutorial no youtube para validar essa parte)
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }

    
    // 2. MENU REDUZIDO PARA DISPOSITIVOS MENORES
    // ============================================
    
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        // Abre/fecha o menu ao clicar no botão
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Altera o ícone do menu
            if (navLinks.classList.contains('active')) {
                menuToggle.textContent = '✕';
            } else {
                menuToggle.textContent = '☰';
            }
        });

        // Fecha o menu ao clicar em um link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.textContent = '☰';
            });
        });

        // Fecha o menu ao clicar fora dele
        document.addEventListener('click', (event) => {
            if (!menuToggle.contains(event.target) && !navLinks.contains(event.target)) {
                navLinks.classList.remove('active');
                menuToggle.textContent = '☰';
            }
        });
    }

    
    // 3. TOGGLE DE TEMA (Claro/Escuro) - Inclui opção para salvar preferência de tema na próxima vez que o usuário visitar
    // ============================================
    
    const themeToggle = document.querySelector('.theme-toggle');

    if (themeToggle) {
        // Verifica se há um tema salvo no localStorage
        const savedTheme = localStorage.getItem('theme');
        
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-mode');
            themeToggle.textContent = '☀️';
        } else {
            themeToggle.textContent = '🌙';
        }

        // Alterna o tema ao clicar no botão
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            
            // Atualiza o ícone e salva a preferência
            if (document.body.classList.contains('dark-mode')) {
                themeToggle.textContent = '☀️';
                localStorage.setItem('theme', 'dark');
            } else {
                themeToggle.textContent = '🌙';
                localStorage.setItem('theme', 'light');
            }
        });
    }

    


    
    // ============================================
    // 6. VALIDAÇÃO  DOS CAMPOS  COM MENSAGENS DE ERRO
    // ============================================
    
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');

    // Validação  do nome
    if (nameInput) {
        nameInput.addEventListener('blur', () => {
            const nameError = document.getElementById('name-error');
            if (nameInput.value.trim().length < 2) {
                nameError.textContent = 'O nome deve ter pelo menos 2 caracteres.';
            } else {
                nameError.textContent = '';
            }
        });
    }

    // Validação  do e-mail
    if (emailInput) {
        emailInput.addEventListener('blur', () => {
            const emailError = document.getElementById('email-error');
            if (!validateEmail(emailInput.value.trim())) {
                emailError.textContent = 'Por favor, insira um e-mail válido.';
            } else {
                emailError.textContent = '';
            }
        });
    }

    // Validação do assunto
    if (subjectInput) {
        subjectInput.addEventListener('blur', () => {
            const subjectError = document.getElementById('subject-error');
            if (subjectInput.value.trim().length < 5) {
                subjectError.textContent = 'O assunto deve ter pelo menos 5 caracteres.';
            } else {
                subjectError.textContent = '';
            }
        });
    }
    
});
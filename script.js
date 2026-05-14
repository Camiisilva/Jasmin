document.addEventListener('DOMContentLoaded', () => {
    // Inicializar Ícones
    lucide.createIcons();

    // --- Configurações de O Ciruja (O Assistente Sábio) ---
    const cirujaMessages = {
        'energia-alta': "Sua luz está vibrante hoje. O que vamos criar?",
        'motivada': "Sinto seu foco. É o momento perfeito para semear novos planos.",
        'sensivel': "A suavidade é sua força hoje. Honre seu ritmo.",
        'ansiosa': "Respire... observe o movimento das partículas. Estou aqui.",
        'cansada': "O silêncio também faz o jardim crescer. Descanse.",
        'save-diary': "Sua memória foi guardada no coração do Jasmin. ✨",
        'welcome': "Bem-vinda ao seu refúgio, Camila."
    };

    const cirujaBox = document.getElementById('ciruja-box');
    const cirujaText = document.getElementById('ciruja-text');

    function showCiruja(message) {
        if (!cirujaBox) return;
        cirujaText.innerText = message;
        cirujaBox.style.display = 'block';
        setTimeout(() => {
            cirujaBox.style.display = 'none';
        }, 5000);
    }

    // --- Check-in de Humor com Reação Visual ---
    const moodBtns = document.querySelectorAll('.mood-btn');
    moodBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const mood = btn.getAttribute('data-mood');
            moodBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            showCiruja(cirujaMessages[mood]);
            createPetals(3); // Reação visual sutil
        });
    });

    // --- Calendário Premium ---
    const calendarGrid = document.getElementById('main-calendar');
    if (calendarGrid) {
        for (let i = 1; i <= 31; i++) {
            const day = document.createElement('div');
            day.className = 'calendar-day';
            day.style.cssText = `
                aspect-ratio: 1;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 11px;
                font-weight: 700;
                border-radius: 12px;
                background: rgba(255,255,255,0.03);
                cursor: pointer;
                transition: all 0.3s;
            `;
            day.innerText = i;
            if (i === 12) {
                day.style.background = 'var(--purple-grey)';
                day.style.boxShadow = '0 0 15px var(--purple-grey)';
            }
            calendarGrid.appendChild(day);
        }
    }

    // --- Feedback do Diário (Momento Imersivo) ---
    const saveDiaryBtn = document.getElementById('save-diary');
    const gardenFeedback = document.getElementById('garden-feedback');
    if (saveDiaryBtn) {
        saveDiaryBtn.addEventListener('click', () => {
            const textarea = document.querySelector('.journal-input');
            if (textarea && textarea.value.trim()) {
                createPetals(10);
                showCiruja(cirujaMessages['save-diary']);
                textarea.value = '';
                
                if (gardenFeedback) {
                    gardenFeedback.style.opacity = '1';
                    setTimeout(() => gardenFeedback.style.opacity = '0', 4000);
                }
            }
        });
    }

    function createPetals(count) {
        for (let i = 0; i < count; i++) {
            const petal = document.createElement('div');
            petal.className = 'petal-rise';
            petal.innerHTML = '🌸';
            petal.style.left = Math.random() * 80 + 10 + '%';
            petal.style.top = '80%';
            petal.style.animationDelay = Math.random() * 0.5 + 's';
            document.body.appendChild(petal);
            setTimeout(() => petal.remove(), 3000);
        }
    }

    // --- Navegação Atmosférica ---
    const navItems = document.querySelectorAll('.nav-item');
    const screens = document.querySelectorAll('.screen');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const target = item.getAttribute('data-screen');
            if (!target) return;

            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            screens.forEach(screen => {
                screen.classList.remove('active');
                if (screen.id === target) screen.classList.add('active');
            });

            lucide.createIcons();
        });
    });

    // --- Modo Respiro ---
    const btnRespiro = document.getElementById('btn-respiro');
    if (btnRespiro) {
        btnRespiro.addEventListener('click', () => {
            showCiruja("Inspire... sinta a luz... expire lentamente.");
            createPetals(5);
        });
    }

    // --- Onboarding Sutil ---
    setTimeout(() => {
        showCiruja(cirujaMessages['welcome']);
    }, 2000);

    // Reação ao clicar no Ciruja Mini
    document.getElementById('ciruja-trigger')?.addEventListener('click', () => {
        showCiruja("Estou aqui observando seu bem-estar.");
    });
});

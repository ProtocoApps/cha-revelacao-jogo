// Dados do jogo
const questions = [
    {
        question: "O que acontece com os papais quando o bebê nasce?",
        options: ["Dormem mais", "Viram especialistas em trocar fralda", "Esquecem o que é silêncio", "Ficam Assustados"],
        correct: 2
    },
    {
        question: "Qual o novo prato gourmet dos pais de recém-nascido?",
        options: ["Café frio e pão mordido", "Pizza quentinha toda noite", "Churrasco na varanda", "Jantar romântico à luz de velas"],
        correct: 0
    },
    {
        question: "Qual é o \"cheiro\" que todo pai e mãe aprendem a reconhecer imediatamente?",
        options: ["Perfume do bebê", "Leite", "Cocô na fralda", "Todas as Alternativas"],
        correct: 3
    },
    {
        question: "Qual é o horário preferido do bebê para fazer cocô?",
        options: ["De manhã", "De tarde", "Exatamente quando os pais estão saindo de casa", "À noite"],
        correct: 2
    },
    {
        question: "Qual é a principal função do choro do bebê?",
        options: ["Fazer drama", "Comunicar necessidades", "Brincar", "Testar a paciência dos pais 😂"],
        correct: 1
    },
    {
        question: "Qual desses personagens é quase sempre o favorito do bebê?",
        options: ["Super-herói da Marvel", "Galinha Pintadinha", "Homem-Aranha", "Batman"],
        correct: 1
    },
    {
        question: "Qual é a melhor posição para um bebê dormir?",
        options: ["De barriga para cima", "De lado", "De barriga para baixo", "Sentado"],
        correct: 0
    },
    {
        question: "Quantos meses um bebê geralmente começa a engatinhar?",
        options: ["4-6 meses", "6-8 meses", "8-10 meses", "10-12 meses"],
        correct: 2
    },
    {
        question: "Qual é o primeiro sentido que o bebê desenvolve ainda na barriga?",
        options: ["Visão", "Olfato", "Audição", "Paladar"],
        correct: 2
    },
    {
        question: "Qual é a velocidade média de crescimento de um bebê no primeiro ano?",
        options: ["Cresce 2 cm", "Dobra o tamanho", "Triplica de altura", "Não muda muito"],
        correct: 1
    },
    {
        question: "O que previne a vacina BCG, dada no bebê logo após o nascimento?",
        options: ["Poliomielite", "Tuberculose", "Sarampo", "Gripe"],
        correct: 1
    },
    {
        question: "Quando geralmente aparecem os primeiros dentinhos do bebê?",
        options: ["2 meses", "4 meses", "6 meses", "12 meses"],
        correct: 2
    }
];

// Estado do jogo
let currentQuestion = 0;
let score = 0;
let timer = null;
let timeLeft = 30;
let gameStarted = false;

// Elementos do DOM
const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const resultScreen = document.getElementById('result-screen');
const transitionScreen = document.getElementById('transition-screen');

const finalScreen = document.getElementById('final-screen');

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const continueBtn = document.getElementById('continue-btn');

const playAgainBtn = document.getElementById('play-again-btn');

const questionText = document.getElementById('question-text');
const optionBtns = document.querySelectorAll('.option-btn');
const scoreElement = document.getElementById('score');
const currentQuestionElement = document.getElementById('current-question');
const totalQuestionsElement = document.getElementById('total-questions');
const timeLeftElement = document.getElementById('time-left');
const timerFill = document.getElementById('timer-fill');
const baby = document.getElementById('baby');
const resultMessage = document.getElementById('result-message');
const babyResult = document.getElementById('baby-result');
const finalScore = document.getElementById('final-score');
const finalBaby = document.getElementById('final-baby');
const explosionSound = document.getElementById('explosion-sound');

// Função para mostrar uma tela específica
function showScreen(screen) {
    // Esconder todas as telas
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    // Mostrar a tela desejada
    screen.classList.add('active');
}

// Função para embaralhar array
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Função para iniciar o jogo
function startGame() {
    currentQuestion = 0;
    score = 0;
    gameStarted = true;
    
    // Esconder o texto de fundo
    document.body.classList.add('game-started');
    
    // NÃO embaralhar perguntas - manter ordem fixa
    // shuffleArray(questions);
    
    showScreen(gameScreen);
    loadQuestion();
}

// Função para carregar uma pergunta
function loadQuestion() {
    if (currentQuestion >= questions.length) {
        endGame();
        return;
    }

    const question = questions[currentQuestion];
    questionText.textContent = question.question;
    
    // Atualizar progresso
    currentQuestionElement.textContent = currentQuestion + 1;
    totalQuestionsElement.textContent = questions.length;
    
    // Atualizar opções
    optionBtns.forEach((btn, index) => {
        btn.textContent = question.options[index];
        btn.className = 'option-btn';
        btn.disabled = false;
    });
    
    // Resetar timer
    timeLeft = 30;
    timeLeftElement.textContent = timeLeft;
    timerFill.style.width = '100%';
    
    // Resetar bebê
    baby.className = 'baby';
    baby.innerHTML = '<div class="baby-face">👶</div>';
    
    // Iniciar timer
    startTimer();
}

// Função para iniciar o timer
function startTimer() {
    if (timer) clearInterval(timer);
    
    timer = setInterval(() => {
        timeLeft--;
        timeLeftElement.textContent = timeLeft;
        timerFill.style.width = (timeLeft / 30 * 100) + '%';
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            timeUp();
        }
    }, 1000);
}

// Função para quando o tempo acabar
function timeUp() {
    clearInterval(timer);
    
    // Desabilitar botões
    optionBtns.forEach(btn => btn.disabled = true);
    
    // Fazer o bebê explodir
    baby.classList.add('explode');
    baby.innerHTML = '<div class="baby-face">💥</div>';
    
    // Mostrar resultado
    setTimeout(() => {
        showResult(false, 'Tempo esgotado! O bebê explodiu! 💥');
    }, 1000);
}

// Função para verificar resposta
function checkAnswer(selectedIndex) {
    clearInterval(timer);
    
    const question = questions[currentQuestion];
    const isCorrect = selectedIndex === question.correct;
    
    // Desabilitar botões
    optionBtns.forEach(btn => btn.disabled = true);
    
    // Marcar resposta correta
    optionBtns[question.correct].classList.add('correct');
    
    if (isCorrect) {
        score++;
        scoreElement.textContent = score;
        
        // Não revelar sexo do bebê ainda - só no final se acertar tudo
        baby.classList.add('reveal');
        baby.innerHTML = '<div class="baby-face">👶</div>';
        
        setTimeout(() => {
            showResult(true, 'Parabéns vocês acertaram, não é mais do que obrigação heheheh 😄');
        }, 1000);
    } else {
        // Marcar resposta incorreta
        optionBtns[selectedIndex].classList.add('incorrect');
        
        // Fazer o bebê explodir
        baby.classList.add('explode');
        baby.innerHTML = '<div class="baby-face">💥</div>';
        
        setTimeout(() => {
            showResult(false, 'Ops! Resposta incorreta! O bebê explodiu! 💥');
        }, 1000);
    }
}

// Função para mostrar resultado
function showResult(isCorrect, message) {
    if (isCorrect) {
        // Verificar se é a última pergunta (todas acertadas)
        const isLastQuestion = currentQuestion >= questions.length - 1;
        
        let congratsHtml;
        if (isLastQuestion) {
            // Mensagem especial para quando acertar todas as perguntas
            congratsHtml = '<span class="congrats-text">Parabéns Papais</span><p class="subtitle-text" style="font-size: 1.3rem; margin-top: 1rem; color: #666;">Muito bem Mamãe e Papai, vamos ver se sou menino ou menina?</p>';
        } else {
            // Mensagem normal para perguntas intermediárias
            congratsHtml = '<span class="congrats-text">Parabéns vocês acertaram</span><span class="subtitle-text">, não é mais do que obrigação heheheh 😄</span>';
            
            // Adicionar a frase extra APENAS para a primeira pergunta (índice 0)
            if (currentQuestion === 0) {
                congratsHtml += '<p class="additional-message">(Mas virar especialistas em trocar fralda e ficar assustados também é real! 😂)</p>';
            }
        }
        
        resultMessage.innerHTML = congratsHtml;
        // Aplicar animações de entrada e brilho
        setTimeout(() => {
            const congratsSpan = resultMessage.querySelector('.congrats-text');
            const subtitleSpan = resultMessage.querySelector('.subtitle-text');
            const additionalMessage = resultMessage.querySelector('.additional-message');
            if (congratsSpan) congratsSpan.style.animation = 'bounceText 0.8s ease-in-out, textGlow 2s ease-in-out infinite alternate';
            if (subtitleSpan) subtitleSpan.style.animation = 'fadeIn 1s ease-in-out 0.5s both';
            if (additionalMessage) additionalMessage.style.animation = 'fadeIn 1s ease-in-out 0.8s both';
        }, 100);
        
        babyResult.innerHTML = '👶';
        babyResult.style.color = '#4ecdc4';
        

        
        // Mostrar botão apropriado e esconder botão de reiniciar
        const nextBtn = document.getElementById('next-btn');
        const restartBtn = document.getElementById('restart-btn');
        
        // FORÇAR esconder o botão de reiniciar quando acertar
        nextBtn.style.display = 'block';
        restartBtn.style.display = 'none';
        restartBtn.style.visibility = 'hidden';
        restartBtn.style.opacity = '0';
        
        if (isLastQuestion) {
            nextBtn.textContent = 'Ver Resultado Final';
        } else {
            nextBtn.textContent = 'Próxima Pergunta';
        }
        
        showScreen(resultScreen);
    } else {
        // Errou - mostrar mensagem com frase motivacional
        resultMessage.innerHTML = '<p style="font-size: 1.5rem; margin-bottom: 1rem; color: #333;">Vocês estão realmente tentando?</p><p style="font-size: 1.2rem; color: #666;">' + message + '</p>';
        
        babyResult.innerHTML = '💥';
        babyResult.style.color = '#ff6b6b';
        
        // Tocar som de explosão
        explosionSound.currentTime = 0;
        explosionSound.play().catch(e => console.log('Erro ao tocar som:', e));
        
        // Esconder o botão "Próxima Pergunta" e mostrar botão de tentar novamente quando errar
        const nextBtn = document.getElementById('next-btn');
        const restartBtn = document.getElementById('restart-btn');
        
        // FORÇAR mostrar o botão de tentar novamente quando errar
        nextBtn.style.display = 'none';
        restartBtn.style.display = 'block';
        restartBtn.style.visibility = 'visible';
        restartBtn.style.opacity = '1';
        restartBtn.textContent = 'Tentar Novamente';
        
        showScreen(resultScreen);
        

    }
}

// Função para próxima pergunta
function nextQuestion() {
    // Verificar se é a última pergunta
    if (currentQuestion >= questions.length - 1) {
        endGame();
        return;
    }
    
    currentQuestion++;
    
    // Verificar se acabou de completar a pergunta 8 (índice 7)
    if (currentQuestion === 8) {
        // Mostrar tela de transição para perguntas difíceis
        showScreen(transitionScreen);
    } else {
        // VOLTAR PARA A TELA DO JOGO
        showScreen(gameScreen);
        loadQuestion();
    }
}

// Função para reiniciar jogo
function restartGame() {
    currentQuestion = 0;
    score = 0;
    scoreElement.textContent = '0';
    
    // Mostrar o texto de fundo novamente
    document.body.classList.remove('game-started');
    
    startGame();
}

// Função para finalizar jogo
function endGame() {
    gameStarted = false;
    finalScore.textContent = score;
    
    // Verificar se acertou todas as perguntas
    if (score === questions.length) {
        // Acertou tudo - revelar que é uma menina
        finalBaby.innerHTML = '👶';
        finalBaby.setAttribute('title', 'Parabéns! Vocês acertaram todas as perguntas! É uma menina! 🎉');
        
        // Alterar o fundo da tela para azul forte - toda a tela
        const finalScreen = document.getElementById('final-screen');
        finalScreen.style.background = 'linear-gradient(135deg, #0066cc 0%, #1e90ff 100%)';
        document.body.style.background = 'linear-gradient(135deg, #0066cc 0%, #1e90ff 100%)';
        
        // Alterar o conteúdo da tela final para menina
        const finalScreenContent = document.querySelector('#final-screen .content');
        finalScreenContent.innerHTML = `
            <h2 style="color: #87ceeb; text-shadow: 0 0 10px rgba(135, 206, 235, 0.8); font-weight: 700;">🎉 Jogo Finalizado! 🎉</h2>
            <p style="color: #87ceeb; font-weight: 600; text-shadow: 0 0 5px rgba(135, 206, 235, 0.6);">Sua pontuação final: <span id="final-score">${score}</span></p>
            <div style="margin: 2rem 0; display: flex; justify-content: center;">
                <img src="WhatsApp Image 2025-08-19 at 20.53.12.jpeg" style="width: 300px; height: 225px; border-radius: 15px; box-shadow: 0 8px 25px rgba(0,0,0,0.4); border: 3px solid #87ceeb;" alt="Ultrassom do Isaac">
            </div>
            <p style="font-size: 1.4rem; color: #87ceeb; text-align: center; margin: 1rem 0; font-weight: 600; text-shadow: 0 0 10px rgba(135, 206, 235, 0.8);">✨ "É um menininho! 💙 Nosso pequeno já chegou enchendo nosso coração de amor e alegria! Seja bem vindo Isaac" ✨</p>
        `;
        

    } else {
        // Não acertou tudo - mostrar bebê explodido
        finalBaby.innerHTML = '💥';
        finalBaby.setAttribute('title', 'Ops! Vocês não acertaram todas as perguntas! O bebê explodiu! 💥');
    }
    
    showScreen(finalScreen);
}



// Event listeners
startBtn.addEventListener('click', startGame);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', () => {
    // Se está na tela de resultado após erro, continuar da mesma pergunta
    // Se está na tela final, reiniciar o jogo completo
    if (document.getElementById('result-screen').classList.contains('active')) {
        // Resetar estado da pergunta atual (limpar marcações de certo/errado)
        optionBtns.forEach(btn => {
            btn.disabled = false;
            btn.classList.remove('correct', 'incorrect');
        });
        
        // Resetar bebê
        baby.className = 'baby';
        baby.innerHTML = '<div class="baby-face">👶</div>';
        
        // Continuar da mesma pergunta
        showScreen(gameScreen);
        loadQuestion();
    } else {
        // Reiniciar jogo completo
        restartGame();
    }
});
continueBtn.addEventListener('click', () => {
    // Ir direto para a pergunta 9
    showScreen(gameScreen);
    loadQuestion();
});

playAgainBtn.addEventListener('click', () => {
    // Mostrar o texto de fundo novamente
    document.body.classList.remove('game-started');
    showScreen(startScreen);
});

// Event listeners para as opções
optionBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        if (!btn.disabled && gameStarted) {
            checkAnswer(index);
        }
    });
});



// Event listener para o bebê (clique para dica)
baby.addEventListener('click', () => {
    if (gameStarted && !baby.classList.contains('explode') && !baby.classList.contains('reveal')) {
        baby.style.transform = 'scale(1.2)';
        setTimeout(() => {
            baby.style.transform = 'scale(1)';
        }, 200);
    }
});

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    // Garantir que a tela inicial está ativa
    showScreen(startScreen);
});

    const choices = document.querySelectorAll('.choice');
    const resultText = document.getElementById('result');
    const userScoreEl = document.getElementById('userScore');
    const compScoreEl = document.getElementById('compScore');

    let userScore = 0;
    let compScore = 0;

    const options = ['rock', 'paper', 'scissors'];

    choices.forEach(choice => {
      choice.addEventListener('click', () => {
        const userChoice = choice.dataset.choice;
        const compChoice = options[Math.floor(Math.random() * options.length)];

        choice.classList.add('active');
        setTimeout(() => choice.classList.remove('active'), 300);

        playGame(userChoice, compChoice);
      });
    });

    function playGame(user, comp) {
      if (user === comp) {
        resultText.textContent = `Draw! Both chose ${user}`;
      } else if (
        (user === 'rock' && comp === 'scissors') ||
        (user === 'paper' && comp === 'rock') ||
        (user === 'scissors' && comp === 'paper')
      ) {
        userScore++;
        userScoreEl.textContent = userScore;
        resultText.textContent = `You Win! ${user} beats ${comp}`;
      } else {
        compScore++;
        compScoreEl.textContent = compScore;
        resultText.textContent = `You Lose! ${comp} beats ${user}`;
      }
    }

    function resetGame() {
      userScore = 0;
      compScore = 0;
      userScoreEl.textContent = 0;
      compScoreEl.textContent = 0;
      resultText.textContent = 'Make your move!';
    }
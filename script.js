function checkAnswer(isCorrect, button) {
    const resultDiv = document.getElementById('result');
    const buttons = document.querySelectorAll('.option-btn');
    
    // Disable buttons after answer
    buttons.forEach(btn => {
        btn.style.borderColor = 'rgba(255,255,255,0.1)';
        btn.disabled = true;
        btn.style.cursor = 'default';
    });

    if (isCorrect) {
        button.style.borderColor = 'var(--success)';
        resultDiv.textContent = 'Correct! Great job.';
        resultDiv.className = 'result correct';
    } else {
        button.style.borderColor = 'var(--error)';
        resultDiv.textContent = 'Incorrect. Try again next time!';
        resultDiv.className = 'result wrong';
        
        // Highlight correct answer
        buttons.forEach(btn => {
            if(btn.textContent.includes('HyperText')) {
                btn.style.borderColor = 'var(--success)';
            }
        });
    }
}

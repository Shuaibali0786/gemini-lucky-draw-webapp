document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registration-form');
    const formMessage = document.getElementById('form-message');
    const pickWinnerBtn = document.getElementById('pick-winner-btn');
    const winnerDisplay = document.getElementById('winner-display');
    const winnerName = document.getElementById('winner-name');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        formMessage.textContent = '';
        winnerDisplay.style.display = 'none';

        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        try {
            const response = await fetch('/api/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            const result = await response.json();

            if (response.ok) {
                formMessage.textContent = 'Registration successful!';
                form.reset();
            } else {
                formMessage.textContent = `Error: ${result.error || 'Something went wrong'}`;
            }
        } catch (error) {
            formMessage.textContent = 'An error occurred. Please try again.';
        }
    });

    pickWinnerBtn.addEventListener('click', async () => {
        formMessage.textContent = '';
        try {
            const response = await fetch('/api/pick-winner');
            const result = await response.json();

            if (response.ok) {
                if (result.winner) {
                    winnerName.textContent = result.winner.name;
                    winnerDisplay.style.display = 'block';
                } else {
                    winnerName.textContent = 'No participants yet.';
                    winnerDisplay.style.display = 'block';
                }
            } else {
                 winnerName.textContent = `Error: ${result.error || 'Could not pick a winner'}`;
                 winnerDisplay.style.display = 'block';
            }
        } catch (error) {
            winnerName.textContent = 'An error occurred while picking a winner.';
            winnerDisplay.style.display = 'block';
        }
    });
});

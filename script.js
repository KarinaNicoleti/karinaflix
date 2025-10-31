const filmes = document.querySelectorAll('.filme');
const modal = document.getElementById('trailerModal');
const trailerFrame = document.getElementById('trailerFrame');
const closeBtn = document.querySelector('.close');

filmes.forEach(filme => {
    filme.addEventListener('click', () => {
        const trailerURL = filme.getAttribute('data-trailer');
        if(trailerURL) {
            trailerFrame.src = trailerURL;
            modal.style.display = 'flex';
        } else {
            alert("Trailer indisponível 😢");
        }
    });
});

closeBtn.addEventListener('click', () => {
    trailerFrame.src = '';
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if(e.target === modal) {
        trailerFrame.src = '';
        modal.style.display = 'none';
    }
});

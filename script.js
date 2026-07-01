document.getElementById('botao-compartilhar').addEventListener('click', function() {
    const aviso = document.getElementById('aviso');
    
    if (navigator.share) {
        navigator.share({
            title: 'FIFA Anuncia Substituição da Bola por Drone',
            text: 'Você não vai acreditar nessa inovação maluca da FIFA para a Copa do Mundo!',
            url: window.location.href
        })
        .then(() => aviso.textContent = 'Notícia compartilhada com sucesso!')
        .catch((error) => console.log('Erro ao compartilhar:', error));
    } else {
        navigator.clipboard.writeText(window.location.href);
        aviso.textContent = 'Link copiado para a área de transferência!';
    }
});

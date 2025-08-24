        document.addEventListener('DOMContentLoaded', function() {
            const music = document.getElementById('background-music');
            const playPauseBtn = document.getElementById('play-pause');
            const volumeSlider = document.getElementById('volume');
            const progressBar = document.getElementById('progress-bar');
            const loadingText = document.getElementById('loading-text');
            const playerNameElement = document.getElementById('player-name');

            music.volume = volumeSlider.value;
            
            playPauseBtn.addEventListener('click', function() {
                if (music.paused) {
                    music.play();
                    playPauseBtn.textContent = '❚❚';
                } else {
                    music.pause();
                    playPauseBtn.textContent = '▶';
                }
            });

            volumeSlider.addEventListener('input', function() {
                music.volume = volumeSlider.value;
            });

            document.addEventListener('keydown', function(e) {
                if (e.code === 'Space') {
                    e.preventDefault();
                    playPauseBtn.click();
                }
            });

            let progress = 0;
            const loadingMessages = [
                'Loading world resources...',
                'Loading character models...',
                'Synchronizing with server...',
                'Almost there...',
                'Entering world...'
            ];
            
            const loadingInterval = setInterval(function() {
                progress += Math.random() * 5;
                if (progress >= 100) {
                    progress = 100;
                    clearInterval(loadingInterval);
                    loadingText.textContent = 'Ready!';
                } else {
                    progressBar.style.width = progress + '%';

                    if (progress < 25) {
                        loadingText.textContent = loadingMessages[0];
                    } else if (progress < 50) {
                        loadingText.textContent = loadingMessages[1];
                    } else if (progress < 75) {
                        loadingText.textContent = loadingMessages[2];
                    } else {
                        loadingText.textContent = loadingMessages[3];
                    }
                }
            }, 500);

            document.body.addEventListener('click', function() {
                if (music.paused) {
                    music.play().then(() => {
                        playPauseBtn.textContent = '❚❚';
                    }).catch(err => {
                        console.log('Auto-play prevented:', err);
                    });
                }
            }, { once: true });
        });
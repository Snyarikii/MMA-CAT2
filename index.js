const video = document.getElementById('wildlifeVideo');
        const container = document.getElementById('videoContainer');
        const button = document.getElementById('toggleBtn');

        let isTransitioning = false;

        button.addEventListener('click', () => {
            if (isTransitioning) return; // Block rapid clicking errors

            if (video.paused) {
                isTransitioning = true;
                container.classList.remove('hidden'); // Reveal first

                video.play()
                    .then(() => { isTransitioning = false; })
                    .catch((err) => {
                        console.warn("Playback prevented:", err);
                        isTransitioning = false;
                    });
            } else {
                video.pause();
                container.classList.add('hidden');
            }
        });
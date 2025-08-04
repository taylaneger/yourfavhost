document.addEventListener('DOMContentLoaded', function() {
  const btn = document.getElementById('music-toggle');
  const audio = document.getElementById('bg-music');
  btn.addEventListener('click', () => {
    if (audio.muted) {
      audio.muted = false;
      btn.textContent = '🔈';
    } else {
      audio.muted = true;
      btn.textContent = '🔊';
    }
  });
});
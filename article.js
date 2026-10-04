// Native video controls remain available with or without JavaScript.
document.querySelectorAll('[data-sync]').forEach((group) => {
  const videos = Array.from(group.querySelectorAll('video'));
  if (videos.length < 2) return;
  const controls = document.createElement('div');
  controls.className = 'video-pair-controls';
  const play = document.createElement('button');
  play.type = 'button';
  play.textContent = 'Play both';
  const pause = document.createElement('button');
  pause.type = 'button';
  pause.textContent = 'Pause both';
  play.addEventListener('click', () => {
    const time = videos[0].currentTime;
    videos.forEach((video) => {
      video.currentTime = time;
      video.muted = true;
      video.play().catch(() => { /* Native controls remain available. */ });
    });
  });
  pause.addEventListener('click', () => videos.forEach((video) => video.pause()));
  controls.append(play, pause);
  group.append(controls);
});

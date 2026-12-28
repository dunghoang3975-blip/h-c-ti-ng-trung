(function () {
  const motionQuery = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;
  const mobileQuery = window.matchMedia?.("(max-width: 859px)");
  const reducedDataQuery = window.matchMedia?.("(prefers-reduced-data: reduce)");
  const connection = window.navigator?.connection;
  const canAnimate = () => !document.hidden && !motionQuery?.matches && !mobileQuery?.matches && !reducedDataQuery?.matches && !connection?.saveData;
  const canvas = document.createElement("canvas");
  canvas.id = "petals-canvas";
  canvas.setAttribute("aria-hidden", "true");

  const context = canvas.getContext("2d");
  if (!context) return;

  document.body.prepend(canvas);

  const colors = ["#b83232", "#d14949", "#8f2424"];
  const petals = [];
  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let elapsed = 0;
  let previousFrame = 0;
  let frameId = 0;

  function randomBetween(min, max) {
    return min + Math.random() * (max - min);
  }

  function createPetal(initial) {
    return {
      x: randomBetween(0, width),
      y: initial ? randomBetween(-height, height) : randomBetween(-24, -8),
      size: randomBetween(8, 14),
      color: colors[Math.floor(Math.random() * colors.length)],
      opacity: randomBetween(0.35, 0.75),
      fallSpeed: randomBetween(13, 25),
      drift: randomBetween(-5, 5),
      sway: randomBetween(5, 14),
      swaySpeed: randomBetween(0.4, 0.8),
      phase: randomBetween(0, Math.PI * 2),
      rotation: randomBetween(0, Math.PI * 2),
      spin: randomBetween(-0.12, 0.12)
    };
  }

  function resizeCanvas() {
    if(!canAnimate())return;
    width = window.innerWidth;
    height = window.innerHeight;
    pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    const targetCount = 12;
    while (petals.length > targetCount) petals.pop();
    while (petals.length < targetCount) petals.push(createPetal(true));
  }

  function drawPetal(petal, time) {
    const x = petal.x + Math.sin(time * petal.swaySpeed + petal.phase) * petal.sway;
    const y = petal.y;
    const size = petal.size;

    context.save();
    context.translate(x, y);
    context.rotate(petal.rotation);
    context.globalAlpha = petal.opacity;
    context.fillStyle = petal.color;
    context.beginPath();
    context.moveTo(0, size * 0.5);
    context.bezierCurveTo(-size * 0.54, size * 0.18, -size * 0.48, -size * 0.42, -size * 0.17, -size * 0.46);
    context.quadraticCurveTo(-size * 0.06, -size * 0.47, 0, -size * 0.34);
    context.quadraticCurveTo(size * 0.06, -size * 0.47, size * 0.17, -size * 0.46);
    context.bezierCurveTo(size * 0.48, -size * 0.42, size * 0.54, size * 0.18, 0, size * 0.5);
    context.closePath();
    context.fill();
    context.restore();
  }

  function animate(timestamp) {
    frameId = 0;
    if (!canAnimate()) return;
    if(previousFrame && timestamp-previousFrame < 1000/30-2){
      frameId=window.requestAnimationFrame(animate);return;
    }
    const delta = previousFrame
      ? Math.min((timestamp - previousFrame) / 1000, 0.1)
      : 0;
    previousFrame = timestamp;
    elapsed += delta;
    context.clearRect(0, 0, width, height);

    petals.forEach(function (petal) {
      petal.y += petal.fallSpeed * delta;
      petal.x += petal.drift * delta;
      petal.rotation += petal.spin * delta;
      if (petal.y > height + petal.size) {
        Object.assign(petal, createPetal(false));
      }
      if (petal.x < -20) petal.x = width + 20;
      if (petal.x > width + 20) petal.x = -20;
      drawPetal(petal, elapsed);
    });

    frameId = window.requestAnimationFrame(animate);
  }

  function stopAnimation() {
    if (frameId) window.cancelAnimationFrame(frameId);
    frameId = 0;
    previousFrame = 0;
    context.clearRect(0, 0, width, height);
  }

  function startAnimation() {
    if (frameId || !canAnimate()) return;
    resizeCanvas();
    previousFrame = 0;
    frameId = window.requestAnimationFrame(animate);
  }

  function updateAnimation() {
    canvas.hidden=!canAnimate();
    if (!canAnimate()) {
      stopAnimation();
      canvas.width=canvas.height=1;
      petals.length=0;
    } else startAnimation();
  }
  window.addEventListener("resize",resizeCanvas,{passive:true});
  document.addEventListener("visibilitychange",updateAnimation);
  for(const query of [motionQuery,mobileQuery,reducedDataQuery]){
    if(query?.addEventListener)query.addEventListener("change",updateAnimation);
    else query?.addListener?.(updateAnimation);
  }
  connection?.addEventListener?.("change",updateAnimation);
  updateAnimation();
})();

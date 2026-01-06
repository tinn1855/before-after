document.addEventListener("DOMContentLoaded", function () {
  const sliderHandle = document.getElementById("sliderHandle");
  const afterImage = document.getElementById("afterImage");
  const sliderContainer = document.querySelector(".slider-container");

  let isDragging = false;
  let currentPosition = 50;

  updateSliderPosition(currentPosition);

  sliderHandle.addEventListener("mousedown", startDrag);
  document.addEventListener("mousemove", drag);
  document.addEventListener("mouseup", stopDrag);

  sliderHandle.addEventListener("touchstart", startDrag);
  document.addEventListener("touchmove", drag);
  document.addEventListener("touchend", stopDrag);

  sliderContainer.addEventListener("click", function (e) {
    if (!isDragging) {
      const rect = sliderContainer.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const percentage = (x / rect.width) * 100;
      currentPosition = Math.max(0, Math.min(100, percentage));
      updateSliderPosition(currentPosition);
    }
  });

  function startDrag(e) {
    isDragging = true;
    e.preventDefault();
    sliderHandle.style.cursor = "grabbing";
  }

  function drag(e) {
    if (!isDragging) return;

    e.preventDefault();
    const rect = sliderContainer.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const x = clientX - rect.left;
    const percentage = (x / rect.width) * 100;

    currentPosition = Math.max(0, Math.min(100, percentage));
    updateSliderPosition(currentPosition);
  }

  function stopDrag() {
    if (isDragging) {
      isDragging = false;
      sliderHandle.style.cursor = "ew-resize";
    }
  }

  function updateSliderPosition(percentage) {
    sliderHandle.style.left = percentage + "%";

    afterImage.style.clipPath = `inset(0 ${100 - percentage}% 0 0)`;
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") {
      currentPosition = Math.max(0, currentPosition - 2);
      updateSliderPosition(currentPosition);
    } else if (e.key === "ArrowRight") {
      currentPosition = Math.min(100, currentPosition + 2);
      updateSliderPosition(currentPosition);
    }
  });
});

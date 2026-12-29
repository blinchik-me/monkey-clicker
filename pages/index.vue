<template>
    <div class="flex items-center justify-center h-screen bg-blue-300 overflow-hidden">
        <div class="relative flex items-center justify-center w-full h-full">
            <div class="absolute top-5 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-lg px-4 py-2 rounded-md shadow-md z-10">
                Pallets: {{ palletCount }}
            </div>
            <canvas
                id="gameCanvas"
                width="400"
                height="600"
                class="block max-w-full max-h-full"
                @click="addHorizontalBoard">
            </canvas>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, onMounted } from "vue"

const palletCount = ref(0);
const horizontalBoardCount = ref(0);

const clouds = reactive([
  { x: 50, y: 50, width: 80, height: 30, speed: 0.5 },
  { x: 200, y: 100, width: 100, height: 40, speed: 0.3 },
  { x: 350, y: 70, width: 120, height: 50, speed: 0.4 }
]);

const pallet = reactive({
  x: 100,
  y: 400,
  width: 200,
  height: 10,
  verticalBoards: [
    { x: 110, y: 400, width: 10, height: 100, color: "#8B4513" },
    { x: 190, y: 400, width: 10, height: 100, color: "#8B4513" },
    { x: 270, y: 400, width: 10, height: 100, color: "#8B4513" }
  ],
  horizontalBoards: []
});

let canvas, ctx;

const initCanvas = () => {
  canvas = document.getElementById("gameCanvas");
  ctx = canvas.getContext("2d");
  scaleCanvas();
  drawBackground();
  drawPallet();

  window.addEventListener("resize", scaleCanvas);
};

const scaleCanvas = () => {
  const containerWidth = canvas.parentElement.offsetWidth;
  const containerHeight = canvas.parentElement.offsetHeight;

  // Рассчитываем соотношение сторон
  const canvasAspect = canvas.width / canvas.height;
  const containerAspect = containerWidth / containerHeight;

  if (canvasAspect > containerAspect) {
    canvas.style.width = "100%";
    canvas.style.height = "auto";
  } else {
    canvas.style.width = "auto";
    canvas.style.height = "100%";
  }
};

const drawBackground = () => {
  ctx.fillStyle = "#87CEEB"; // Sky blue
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw ground
  ctx.fillStyle = "#4b7454"; // Green
  ctx.fillRect(0, canvas.height - 50, canvas.width, 50);

  // Draw clouds
  clouds.forEach(cloud => {
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(cloud.x, cloud.y, cloud.width, cloud.height);
  });
};

const drawPallet = () => {
  // Draw vertical boards
  pallet.verticalBoards.forEach(board => {
    ctx.fillStyle = board.color;
    ctx.fillRect(board.x, board.y, board.width, board.height);
  });

  // Draw horizontal boards
  pallet.horizontalBoards.forEach(board => {
    ctx.fillStyle = board.color;
    ctx.fillRect(board.x, board.y, board.width, board.height);
  });
};

const addHorizontalBoard = () => {
  if (horizontalBoardCount.value < 6) {
    const yOffset = pallet.verticalBoards[0].y - horizontalBoardCount.value * 12;
    const newBoard = {
      x: pallet.verticalBoards[0].x,
      y: yOffset,
      width: pallet.width,
      height: 10,
      color: "#DEB887"
    };
    pallet.horizontalBoards.push(newBoard);
    horizontalBoardCount.value++;
    redraw();

    // Complete pallet if all boards are added
    if (horizontalBoardCount.value === 6) {
      completePallet();
    }
  }
};

const completePallet = () => {
  palletCount.value++;
  resetPallet();
};

const resetPallet = () => {
  pallet.horizontalBoards = [];
  horizontalBoardCount.value = 0;
  redraw();
};

const startCloudAnimation = () => {
  setInterval(() => {
    clouds.forEach(cloud => {
      cloud.x -= cloud.speed;
      if (cloud.x + cloud.width < 0) {
        cloud.x = canvas.width;
      }
    });
    redraw();
  }, 30);
};

const redraw = () => {
  drawBackground();
  drawPallet();
};

onMounted(() => {
  initCanvas();
  startCloudAnimation();
});

</script>

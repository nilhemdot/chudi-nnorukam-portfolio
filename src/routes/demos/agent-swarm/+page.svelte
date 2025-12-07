<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { browser } from '$app/environment';

  let canvas: HTMLCanvasElement;
  let ctx: CanvasRenderingContext2D | null;
  let animationId: number;
  let width: number;
  let height: number;

  // Simulation Parameters
  let numBoids = $state(100);
  let visualRange = 75;
  let speedLimit = 4;
  let separationFactor = $state(0.05);
  let alignmentFactor = 0.05;
  let cohesionFactor = $state(0.01);

  interface Point {
    x: number;
    y: number;
  }

  class Boid {
    x: number;
    y: number;
    vx: number;
    vy: number;
    history: Point[];

    constructor(x: number, y: number) {
      this.x = x;
      this.y = y;
      this.vx = (Math.random() - 0.5) * 4;
      this.vy = (Math.random() - 0.5) * 4;
      this.history = [];
    }

    update() {
      // Simple bounds wrapping
      if (this.x < 0) this.x = width;
      if (this.x > width) this.x = 0;
      if (this.y < 0) this.y = height;
      if (this.y > height) this.y = 0;

      // Update position
      this.x += this.vx;
      this.y += this.vy;

      // History for trails
      this.history.push({ x: this.x, y: this.y });
      if (this.history.length > 10) this.history.shift();
    }

    draw() {
      if (!ctx) return;

      // Draw Trail
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(79, 70, 229, 0.4)'; // Indigo trail
      ctx.lineWidth = 2;
      for (const point of this.history) {
        ctx.lineTo(point.x, point.y);
      }
      ctx.stroke();

      // Draw Head
      ctx.beginPath();
      ctx.fillStyle = '#06B6D4'; // Cyan head
      ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  let boids: Boid[] = [];

  function initBoids() {
    boids = [];
    for (let i = 0; i < numBoids; i++) {
      boids.push(new Boid(Math.random() * width, Math.random() * height));
    }
  }

  function tick() {
    if (!ctx) return;

    ctx.clearRect(0, 0, width, height);

    for (const boid of boids) {
      // Flocking Rules
      const closeBoids: { boid: Boid; dist: number }[] = [];

      for (const other of boids) {
        if (other !== boid) {
          const dx = boid.x - other.x;
          const dy = boid.y - other.y;
          if (Math.abs(dx) < visualRange && Math.abs(dy) < visualRange) {
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < visualRange) {
              closeBoids.push({ boid: other, dist });
            }
          }
        }
      }

      let moveX = 0;
      let moveY = 0;

      // Rule 1: Separation
      let sepX = 0,
        sepY = 0;
      // Rule 2: Alignment
      let avgVX = 0,
        avgVY = 0;
      // Rule 3: Cohesion
      let avgX = 0,
        avgY = 0;

      if (closeBoids.length > 0) {
        for (const item of closeBoids) {
          const other = item.boid;

          // Separation
          if (item.dist < 20) {
            sepX += boid.x - other.x;
            sepY += boid.y - other.y;
          }

          // Alignment
          avgVX += other.vx;
          avgVY += other.vy;

          // Cohesion
          avgX += other.x;
          avgY += other.y;
        }

        avgVX /= closeBoids.length;
        avgVY /= closeBoids.length;
        avgX /= closeBoids.length;
        avgY /= closeBoids.length;

        moveX +=
          sepX * separationFactor +
          (avgVX - boid.vx) * alignmentFactor +
          (avgX - boid.x) * cohesionFactor;

        moveY +=
          sepY * separationFactor +
          (avgVY - boid.vy) * alignmentFactor +
          (avgY - boid.y) * cohesionFactor;
      }

      boid.vx += moveX;
      boid.vy += moveY;

      // Limit Speed
      const speed = Math.sqrt(boid.vx * boid.vx + boid.vy * boid.vy);
      if (speed > speedLimit) {
        boid.vx = (boid.vx / speed) * speedLimit;
        boid.vy = (boid.vy / speed) * speedLimit;
      }

      boid.update();
      boid.draw();
    }

    animationId = requestAnimationFrame(tick);
  }

  function resize() {
    if (!browser) return;
    width = window.innerWidth;
    height = window.innerHeight - 80;
    if (canvas) {
      canvas.width = width;
      canvas.height = height;
    }
  }

  function handlePopulationChange() {
    initBoids();
  }

  onMount(() => {
    if (!browser) return;

    width = window.innerWidth;
    height = window.innerHeight - 80;
    canvas.width = width;
    canvas.height = height;
    ctx = canvas.getContext('2d');

    initBoids();
    tick();

    window.addEventListener('resize', resize);
  });

  onDestroy(() => {
    if (browser) {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    }
  });
</script>

<svelte:head>
  <title>Agent Swarm Simulation | Chudi Nnorukam</title>
  <meta name="description" content="Interactive Boids flocking simulation demonstrating emergent behavior from autonomous agents." />
</svelte:head>

<div class="fixed inset-0 top-16 bg-slate-950 overflow-hidden">
  <div class="absolute top-4 right-4 bg-slate-900/80 backdrop-blur border border-slate-700 p-4 rounded-lg shadow-xl w-64 text-xs z-10">
    <h3 class="font-bold text-cyan-400 mb-3 uppercase tracking-wider">Swarm Controls</h3>

    <div class="space-y-3">
      <div>
        <label class="flex justify-between text-slate-400 mb-1">
          <span>Population</span>
          <span>{numBoids}</span>
        </label>
        <input
          type="range"
          min="10"
          max="300"
          bind:value={numBoids}
          onchange={handlePopulationChange}
          class="w-full accent-cyan-500"
        />
      </div>
      <div>
        <label class="flex justify-between text-slate-400 mb-1">
          <span>Separation</span>
          <span>{(separationFactor * 100).toFixed(0)}%</span>
        </label>
        <input
          type="range"
          min="0"
          max="0.2"
          step="0.01"
          bind:value={separationFactor}
          class="w-full accent-indigo-500"
        />
      </div>
      <div>
        <label class="flex justify-between text-slate-400 mb-1">
          <span>Cohesion</span>
          <span>{(cohesionFactor * 1000).toFixed(0)}%</span>
        </label>
        <input
          type="range"
          min="0"
          max="0.05"
          step="0.001"
          bind:value={cohesionFactor}
          class="w-full accent-indigo-500"
        />
      </div>
    </div>

    <div class="mt-4 pt-3 border-t border-slate-700">
      <a href="/demos" class="text-slate-500 hover:text-white transition-colors">← Exit Simulation</a>
    </div>
  </div>

  <canvas bind:this={canvas} class="block"></canvas>
</div>

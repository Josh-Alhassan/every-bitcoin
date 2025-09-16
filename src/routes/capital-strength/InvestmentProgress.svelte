<script>
  // @ts-nocheck

  // Props
  export let current = 0; // Current investment value
  export let goal = 365; // Goal amount
  export let currency = "$";

  // Computed progress
  $: progress = goal > 0 ? Math.min((current / goal) * 100, 100) : 0;
</script>

<div
  class="w-full p-4 rounded-lg bg-[#f9f9f9] shadow-[0_2px_6px_rgba(0,0,0,0.05)] font-sans"
>
  <h2 class="text-lg font-normal mb-4 text-center">
    You need ${goal - current} to hit 100%
  </h2>

  <div class="bg-[#e5e5e5] h-4 rounded-md overflow-hidden">
    <div
      class="bg-[#ffd700] h-full transition-[width] duration-400 ease-in-out"
      style={`width: ${progress}%`}
    ></div>
  </div>
  <div class="flex justify-between mt-2 text-sm font-medium">
    <!-- <span>$1</span>
    <span>{currency}{current.toLocaleString()} </span>
    <span>{currency}{goal.toLocaleString()}</span> -->
  </div>

  <div class="mt-[0.4rem] text-xs text-[#666666ff] text-right">
    {progress.toFixed(1)}%
  </div>
</div>

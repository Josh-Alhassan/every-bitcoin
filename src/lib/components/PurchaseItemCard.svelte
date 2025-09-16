<script>
  // Props for customization
  export let amount = "$100";
  export let investLabel = "Invested";
  export let investDate = "Today";
  export let assetIcon; // Inline SVG string or Svelte component
  export let assetAmount = "+5000 SAT";
  export let priceUnit = "@ $5,100";
</script>

<div class="py-4 last:border-b-0 border-b border-[#dee1e6s]">
  <div class="flex justify-between items-center">
    <!-- Left side: Invest info -->
    <div class="text-[#565d6d]">
      <h3 class="text-2xl font-bold">{amount}</h3>
      <p>{investLabel}</p>
      <span class="text-sm text-[#565d6d]">{investDate}</span>
    </div>

    <!-- Right side: Asset info -->
    <div class="flex gap-6">
      <div class="mt-2">{@html assetIcon}</div>
      <div>
        <div class="flex items-center gap-[5px]">
          <h3 class="text-2xl font-bold">{assetAmount}</h3>
        </div>
        <p class="text-[#565d6d]">{priceUnit}</p>
      </div>
    </div>
  </div>
</div>

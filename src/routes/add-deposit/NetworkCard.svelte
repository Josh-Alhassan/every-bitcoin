<script lang="ts">
  import "../../app.css";
  export let name: string; // e.g. "BNB Smart Chain (BEP20)"
  export let confirmations: number; // e.g. 5
  export let minDeposit: string; // e.g. "0.01 USDT"
  export let arrival: string; // e.g. "1 min"
  export let selectable: boolean = false; // allow making it clickable/selectable
  export let selected: boolean = false; // highlight when selected
  export let disabled: boolean;
</script>

<div
  class={`rounded-xl border border-gray-200 bg-white shadow-sm p-4 mb-4  transition 
    ${selectable ? "cursor-pointer hover:border-[#FFD700FF] hover:shadow-md" : ""} 
    ${selected ? "border-[#FFD700FF] ring-2 ring-[#FFD700FF]" : ""} `}
>
  <!-- Title -->
  <h3 class="font-bold text-gray-900 text-xl mb-2">{name}</h3>

  <!-- Details -->
  <ul class="text-m text-gray-600 space-y-1">
    <li>{confirmations} block confirmation/s</li>
    <li>Min. deposit &gt;{minDeposit}</li>
    <li>Est. arrival ≈ {arrival}</li>
  </ul>
</div>

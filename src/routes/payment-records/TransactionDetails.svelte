<script lang="ts">
  export let title: string;
  export let details: { label: string; value: string }[] = [];
</script>

<div>
  <!-- Title -->
  {#if title}
    <h2 class="text-center text-[#C7A900] text-[13px] mb-5 font-medium">
      {title}
    </h2>
  {/if}

  <!-- Transaction Details -->
  <div class="py-6 px-5 bg-[#FAFAFB] grid grid-cols-2 gap-y-5 rounded-xl mb-5">
    {#each details as { label, value }}
      <div class="font-light">{label}</div>
      <div class="text-right font-bold">{value}</div>
    {/each}
  </div>
</div>

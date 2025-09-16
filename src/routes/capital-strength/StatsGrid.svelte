<script>
  import StatsCard from "../bitcoin-metric/StatsCard.svelte";

  // Placeholder data for capital strength metrics
  let capitalStrengthData = [
    { title: "Available Capital", amount: "$88" },
    { title: "DCA Plan", amount: "$1 Daily" },
    { title: "Rounds left", amount: "80 rounds" },
    { title: "Exhaustion Date", amount: "Nov 1, 2025" },
  ];

  // Simulating API call
  /*    onMount(async () => {
            const res = await fetch('/api/capital-strength');
            capitalStrengthData = await res.json();
        });
        */
</script>

<div class="grid grid-cols-2 gap-4 content-center mt-[41px]">
  {#each capitalStrengthData as stat}
    <StatsCard title={stat.title} amount={stat.amount} fontWeight="900" />
  {/each}
</div>

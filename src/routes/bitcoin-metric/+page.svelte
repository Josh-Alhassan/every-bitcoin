<script>
  import "../../app.css";
  import Header from "$lib/components/Header.svelte";
  import PerformanceHeader from "./PerformanceHeader.svelte";
  import StatsCard from "./StatsCard.svelte";

  // Example API response
  let statsData = [
    { title: "Total invested", amount: "$5000" },
    { title: "Total BTC", amount: "0.0035 BTC" },
    { title: "Current Price", amount: "$47,500" },
    { title: "Avg Purchase Price", amount: "$42,857" },
    { title: "Returns", amount: "+10.8%", amountColor: "#22C55EFF" },
    { title: "Amount Change", amount: "+$15", amountColor: "#22C55EFF" },
    { title: "Days Invested", amount: "150 days" },
    { title: "Date Started", amount: "Feb 06, 2025" },
    { title: "First Purchase", amount: "Feb 06, 2025" },
    { title: "Consistency Rate", amount: "98%", amountColor: "#22C55EFF" },
  ];

  // Simulating API call
  /* 
	onMount(async () => {
		const res = await fetch('/api/bitcoin-stats');
		statsData = await res.json();
	});
	*/
</script>

<Header title="Bitcoin Metrics" showBack={true} backHref="/dashboard" />

<section class="section">
  <PerformanceHeader
    asset="Bitcoin"
    percentage={10.8}
    message="with high consistency — great work!"
  />

  <div class="mt-[42px] grid grid-cols-2 gap-6">
    {#each statsData as stat}
      <StatsCard
        title={stat.title}
        amount={stat.amount}
        amountColor={stat.amountColor}
      />
    {/each}
  </div>
</section>

<script>
  import CardTitle from "$lib/utility/CardTitle.svelte";
  import CapitalAmount from "$lib/utility/CapitalAmount.svelte";
  import dotsMenu from "$lib/assets/dots-three-outline.svg";
  import StatRow from "$lib/utility/StatRow.svelte";
  import { goto } from "$app/navigation";

  export let title = "Bitcoin";
  export let amount = "$100.00";
  export let totalInvestedLabel = "Total invested";
  export let dailyInvest = "$1 invested daily";
  export let investProfit = "$0.03 increased";
  export let onMenuClick = null;

  // SVG icons as strings
  const dailyInvestIcon = `
		<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="#5c6fadff" viewBox="0 0 256 256">
			<path d="M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"></path>
		</svg>
	`;

  const investProfitIcon = `
		<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="#10b981ff" viewBox="0 0 256 256">
			<path d="M240,56v64a8,8,0,0,1-16,0V75.31l-82.34,82.35a8,8,0,0,1-11.32,0L96,123.31,29.66,189.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0L136,140.69,212.69,64H168a8,8,0,0,1,0-16h64A8,8,0,0,1,240,56Z"></path>
		</svg>
	`;

  function handleOpenBitcoinMetric() {
    goto("/bitcoin-metric");
  }
</script>

<section
  class="bg-[#f8f9fa] rounded-[10px] p-4 px-4 mb-[50px] text-[#171a1f]"
  on:click={handleOpenBitcoinMetric}
>
  <header class="flex justify-between items-center">
    <CardTitle text={title} />
    <!-- svelte-ignore a11y_no_noninteractive_element_to_interactive_role -->
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <img
      src={dotsMenu}
      alt="Menu"
      class="w-5 h-5 cursor-pointer"
      on:click={onMenuClick}
      role="button"
      tabindex="0"
    />
  </header>

  <CapitalAmount {amount} tag="h2" />
  <p class="text-base leading-6 font-normal text-[#565d6d] -mt-[10px]">
    {totalInvestedLabel}
  </p>

  <StatRow icon={dailyInvestIcon} text={dailyInvest} color="#5c6fadff" />
  <StatRow icon={investProfitIcon} text={investProfit} color="#10b981ff" />
</section>

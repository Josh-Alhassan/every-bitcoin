<script>
  import trendUp from "../../lib/assets/trend-up.svg";
  import menu from "../../lib/assets/list.svg";
  import { goto } from "$app/navigation";

  let isOpen = false;

  const toggleMenu = () => {
    isOpen = !isOpen;
  };

  function handleBitcoinPriceNav() {
    goto("/bitcoin-price");
  }
</script>

<div class="pt-[30px] pb-6 px-6 bg-[#f8f9fa] border-b border-[#dee2e6]">
  <div class="flex items-center justify-between">
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
    <img
      src={trendUp}
      alt="Trend Up Icon"
      class="w-6 h-6 cursor-pointer"
      on:click={handleBitcoinPriceNav}
    />

    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
    <img
      src={menu}
      alt="Menu Icon"
      class="w-6 h-6 cursor-pointer"
      on:click={toggleMenu}
    />
  </div>

  <nav class="relative">
    <!-- Menu Items -->
    {#if isOpen}
      <ul
        class="list-none bg-white border-t border-[#dee2e6] text-right flex flex-col justify-start absolute top-full right-0 w-full z-[1000] transition-[max-height] duration-300 ease-in-out"
      >
        <li class="border-b border-[#eee]">
          <a
            href="/bitcoin-metric"
            class="block py-[14px] px-5 text-[#333] no-underline text-base font-['Handlee'] font-bold hover:bg-[rgb(255,215,0)]"
            >Bitcoin Metric</a
          >
        </li>
        <li class="border-b border-[#eee]">
          <a
            href="/capital-strength"
            class="block py-[14px] px-5 text-[#333] no-underline text-base font-['Handlee'] font-bold hover:bg-[rgb(255,215,0)]"
            >Battery Life</a
          >
        </li>
        <li class="border-b border-[#eee]">
          <a
            href="/wallet-address"
            class="block py-[14px] px-5 text-[#333] no-underline text-base font-['Handlee'] font-bold hover:bg-[rgb(255,215,0)]"
            >Wallet Address</a
          >
        </li>
      </ul>
    {/if}
  </nav>
</div>

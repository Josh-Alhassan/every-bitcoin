<script>
  import CardTitle from "$lib/utility/CardTitle.svelte";
  import CardButton from "$lib/utility/CardButton.svelte";
  import CapitalAmount from "$lib/utility/CapitalAmount.svelte";

  import { goto } from "$app/navigation";

  // Props
  export let title = "Capital";
  export let buttonText = "Add Capital";
  export let buttonHref = "/dashboard/capital/add";
  export let amount = "$0.00";
  export let nextPurchaseText = "Next purchase";
  export let nextPurchaseDate = "";
  // export let onButtonClick = null;

  // Optional icons
  export let checkIcon = "";
  export let chartIcon = "";
</script>

<section class="text-[#171a1f] bg-[#f8f9fa] rounded-[10px] p-4 mb-4">
  <div class="flex justify-between items-center">
    <CardTitle text={title} />
    <CardButton text={buttonText} href={buttonHref} type="button" />
  </div>

  <CapitalAmount {amount} tag="h2" />

  <div class="flex items-center justify-between">
    <div class="flex items-center gap-[5px]">
      <img src={checkIcon} alt="Check Icon" />
      <p>{nextPurchaseText} <span>{nextPurchaseDate}</span></p>
    </div>
    {#if chartIcon}
      <img src={chartIcon} alt="Chart Icon" />
    {/if}
  </div>
</section>

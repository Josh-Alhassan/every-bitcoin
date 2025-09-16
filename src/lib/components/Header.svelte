<script>
  export let title = "Default Title";
  export let showBack = false; // Show/hide back arrow
  export let backHref = "./"; // Path to go back to, default is root
  import arrow from "../assets/caret-left.svg";
  import { goto } from "$app/navigation";

  function goBack() {
    goto(backHref);
  }
</script>

<header class="header pt-6 bg-[#f8f9faff]">
  <div
    class="header-container w-full px-6 border-b border-[#dee1e680] pb-6 shadow-sm font-handlee
"
  >
    <!-- This div is to center the header content -->
    <!-- You can add more elements here if needed -->

    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
    <nav class="header-nav grid grid-cols-[1fr_0.1fr_2fr] items-center">
      <!-- svelte-ignore a11y_no_static_element_interactions -->
      <div
        class="flex items-center back-arrow w-5 h-5 cursor-pointer"
        on:click={goBack}
      >
        {#if showBack}
          <img src={arrow} alt="Back" />
        {/if}
        <h4 class="text-m font-[handlee]">Back</h4>
      </div>

      <div></div>

      <h1
        class="title font-['Handlee'] text-xl leading-[28px] font-[700] text-[#171a1f]"
      >
        {title}
      </h1>
    </nav>
  </div>
</header>

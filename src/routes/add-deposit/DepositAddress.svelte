<script lang="ts">
  import { createEventDispatcher } from "svelte";
  import { goto } from "$app/navigation";

  // Props
  export let label: string = "Deposit Address";
  export let address: string; // required
  export let showMore: boolean = true; // toggle "More Details" section
  export let copyIcon: string | null = null; // allow custom copy icon
  export let toggleIcon: string | null = null; // allow custom toggle icon

  const dispatch = createEventDispatcher();
  let copied = false;

  async function copyToClipboard() {
    try {
      await navigator.clipboard.writeText(address);
      copied = true;
      dispatch("copied", { value: address });
      setTimeout(() => (copied = false), 2000);
    } catch (err) {
      console.error("Copy failed", err);
    }
  }
</script>

<!-- Container -->
<div class="p-4 rounded-lg shadow-md bg-white">
  <!-- Header -->
  <div class="flex justify-between mb-4">
    <div class="flex items-center gap-2">
      <p class="text-gray-700 text-xs">{label}</p>
      <!-- Example arrow icon (could be slotted later) -->
    </div>

    <!-- Copy Button -->
    <button
      class="flex items-center justify-center hover:scale-110 transition"
      on:click={copyToClipboard}
      aria-label="Copy address"
    >
      {#if copyIcon}
        <img src={copyIcon} alt="Copy" class="w-6 h-6" />
      {:else}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          fill="currentColor"
          viewBox="0 0 256 256"
          class="text-gray-700"
        >
          <path
            d="M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z"
          />
        </svg>
      {/if}
    </button>
  </div>

  <!-- Address -->
  <p class="font-bold text-base text-gray-900 break-all">
    {address}
  </p>

  <!-- Copy Feedback -->
  {#if copied}
    <p class="text-xs text-green-600 mt-2">Copied to clipboard!</p>
  {/if}
</div>

<!-- More Info -->
{#if showMore}
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <a
    href="#"
    class="flex gap-2 items-center justify-center mt-10 cursor-pointer"
  >
    <p class="text-gray-700 text-sm font-bold">More Details</p>
    {#if toggleIcon}
      <img src={toggleIcon} alt="Toggle" class="w-5 h-5" />
    {:else}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        fill="currentColor"
        viewBox="0 0 256 256"
        class="text-gray-600"
      >
        <path
          d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"
        />
      </svg>
    {/if}
  </a>
{/if}

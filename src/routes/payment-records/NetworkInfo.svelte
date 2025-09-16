<script lang="ts">
  import { createEventDispatcher } from "svelte";

  // Types
  interface InfoItem {
    label: string;
    value: string;
    copyable?: boolean;
    truncate?: boolean;
    maxLength?: number;
  }

  // Props
  export let items: InfoItem[] = [];
  export let backgroundColor: string = " #FAFAFBFF"; // yellow-400
  export let borderRadius: string = "10px";
  export let textColor: string = "#000000";
  export let labelColor: string = "";
  export let valueColor: string = "";
  export let copyIconColor: string = "#FFD700FF";
  export let padding: string = "1rem";
  export let showCopyIcon: boolean = true;
  export let copyFeedbackDuration: number = 2000; // 2 seconds

  const dispatch = createEventDispatcher<{
    copy: { label: string; value: string };
  }>();

  // Copy feedback state
  let copiedItem: string | null = null;
  let copyTimeout: NodeJS.Timeout | null = null;

  // Copy functionality
  async function copyToClipboard(item: InfoItem): Promise<void> {
    if (!item.copyable) return;

    try {
      await navigator.clipboard.writeText(item.value);

      // Clear existing timeout
      if (copyTimeout) {
        clearTimeout(copyTimeout);
      }

      // Show feedback
      copiedItem = item.label;

      // Hide feedback after duration
      copyTimeout = setTimeout(() => {
        copiedItem = null;
        copyTimeout = null;
      }, copyFeedbackDuration);

      dispatch("copy", { label: item.label, value: item.value });
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  }

  // Truncate long text
  function truncateText(text: string, maxLength: number = 20): string {
    if (text.length <= maxLength) return text;
    return `${text.slice(0, maxLength)}...`;
  }

  // Get display value
  function getDisplayValue(item: InfoItem): string {
    if (item.truncate && item.maxLength) {
      return truncateText(item.value, item.maxLength);
    }
    return item.value;
  }
</script>

<div class="relative">
  <div
    class="rounded-[{borderRadius}] grid grid-cols-2 gap-y-5 font-[inter]"
    style="background-color: {backgroundColor}; padding: {padding}; color: {textColor};"
  >
    {#each items as item}
      <!-- Label -->
      <div class=" font-light" style="color: {labelColor || textColor};">
        {item.label}
      </div>

      <!-- Value with optional copy -->
      <div class="flex items-center justify-end gap-2">
        <div
          class="text-right font-bold break-all"
          style="color: {valueColor || textColor};"
          title={item.truncate ? item.value : ""}
        >
          {getDisplayValue(item)}
        </div>

        {#if item.copyable && showCopyIcon}
          <button
            type="button"
            on:click={() => copyToClipboard(item)}
            class="flex-shrink-0 hover:opacity-70 transition-opacity cursor-pointer p-1 rounded relative"
            aria-label="Copy {item.label}"
            title="Copy {item.label}"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              fill={copyIconColor}
              viewBox="0 0 256 256"
            >
              <path
                d="M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z"
              ></path>
            </svg>
          </button>
        {/if}
      </div>
    {/each}
  </div>

  <!-- Copy Feedback Toast -->
  {#if copiedItem}
    <div
      class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg text-sm font-medium z-10 animate-fade-in-out"
    >
      ✓ {copiedItem} copied!
    </div>
  {/if}
</div>

<style>
  /* Ensure proper text wrapping for long addresses */
  .break-all {
    word-break: break-all;
    overflow-wrap: break-word;
  }

  /* Copy feedback animation */
  @keyframes fade-in-out {
    0% {
      opacity: 0;
      transform: translate(-50%, -50%) scale(0.8);
    }
    20% {
      opacity: 1;
      transform: translate(-50%, -50%) scale(1);
    }
    80% {
      opacity: 1;
      transform: translate(-50%, -50%) scale(1);
    }
    100% {
      opacity: 0;
      transform: translate(-50%, -50%) scale(0.8);
    }
  }

  .animate-fade-in-out {
    animation: fade-in-out 2s ease-in-out;
  }
</style>

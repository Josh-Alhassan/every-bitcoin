<script>
  export let text = ""; // Main label text
  export let spanText = ""; // Optional span text
  /**
   * @type {(() => void) | null}
   */
  export let onSpanClick = null; // Optional click handler for span
  export let cooldown = 30; // Cooldown in seconds for resend functionality

  let remainingTime = 0;
  /**
   * @type {number | undefined}
   */
  let timer;

  function handleClick() {
    if (remainingTime > 0) return; // Ignore clicks during cooldown
    if (typeof onSpanClick === "function") {
      onSpanClick();
    }

    // start cooldown
    remainingTime = cooldown;
    timer = setInterval(() => {
      remainingTime -= 1;
      if (remainingTime <= 0) {
        clearInterval(timer);
      }
    }, 1000);
  }
</script>

<p
  class="text-sm leading-5 font-normal text-[#565d6d] mt-[9px] mb-[49px] text-center"
>
  {text}
  {#if spanText}
    <button
      type="button"
      class="text-[#171a1f] font-semibold cursor-pointer underline transition-colors duration-300 italic bg-transparent border-0 p-0 font-inherit text-inherit hover:text-[#007bff] disabled:text-[#999999] disabled:cursor-not-allowed disabled:no-underline"
      on:click={handleClick}
      disabled={remainingTime > 0}
    >
      {#if remainingTime > 0}
        Resend in ({remainingTime}s)
      {:else}
        {spanText}
      {/if}
    </button>
  {/if}
</p>

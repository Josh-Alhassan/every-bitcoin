<script>
  // @ts-nocheck

  export let text = ""; // Button text
  export let href = ""; // If set, renders as a link
  export let onClick = null; // Optional click handler
  export let type = "button"; // For <button> usage
  export let foreColor = "#564900FF"; // Extra styles
  export let backgroundColor = "#FFD700FF"; // Background color for the button
  export let fontWeight = "700"; // Font weight for the button
</script>

{#if href}
  <a
    class="py-[10px] px-5 rounded-[5px] no-underline transition-colors duration-300 ease-in-out font-['Handlee'] cursor-pointer border-none hover:bg-[rgb(90,77,3)]"
    style={`color:${foreColor} ; background-color:${backgroundColor}; font-weight: ${fontWeight}`}
    {href}
    on:click={onClick}
  >
    {text}
  </a>
{:else}
  <button
    {type}
    class="py-[10px] px-5 rounded-[5px] no-underline transition-colors duration-300 ease-in-out font-['Handlee'] cursor-pointer border-none hover:bg-[rgb(90,77,3)]"
    style={`color:${foreColor}; background-color:${backgroundColor}; font-weight: ${fontWeight}`}
    on:click={onClick}
  >
    {text}
  </button>
{/if}

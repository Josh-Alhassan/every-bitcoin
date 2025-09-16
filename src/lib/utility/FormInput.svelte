<script>
  import { onMount } from "svelte";

  export let value = "";
  export let placeholder = "";
  export let className = "";
  export let type = "text";
  export let id = "";
  export let name = "";
  export let onInput;
  export let error = ""; // <-- error message from parent or internal
  export let showError = false; // <-- flag to display error

  /**
   * @type {HTMLInputElement}
   */
  let inputRef;

  onMount(() => {
    inputRef.focus();
  });
</script>

<div>
  <input
    bind:value
    {placeholder}
    class={`text-sm mb-6 text-[#333333] w-full h-12 p-3 pr-[34px] border-none border-b border-[#171a1f] outline-none bg-[#f8f9fa] shadow-[0_1px_0_#bdc1ca] hover:bg-[#f8f9fa] hover:shadow-[0_1px_0_#bdc1ca] focus:text-[#bdc1ca] focus:bg-[#f8f9fa] focus:shadow-[0_1px_0_#bdc1ca] ${className} ${showError ? "border-b border-red-500" : ""}`}
    {type}
    {id}
    {name}
    on:input={onInput}
    bind:this={inputRef}
    autofocus
  />

  {#if showError && error}
    <p class="text-xs text-red-500 -mt-5 mb-4">{error}</p>
  {/if}
</div>

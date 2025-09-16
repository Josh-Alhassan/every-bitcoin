<script>
  // Props
  export let value = "";
  export let options = [];
  export let placeholder = "Select option";
  export let disabled = false;

  // Normalize options to always have value and label properties
  $: normalizedOptions = options.map((option) => {
    if (typeof option === "string") {
      return { value: option, label: option };
    }
    return { value: option.value, label: option.label || option.value };
  });

  // Custom select state
  let isOpen = false;
  let selectElement;

  function toggleDropdown() {
    if (!disabled) {
      isOpen = !isOpen;
    }
  }

  function selectOption(option) {
    value = option.value;
    isOpen = false;

    // Dispatch custom event for parent components
    const event = new CustomEvent("change", {
      detail: { value: option.value, label: option.label },
    });
    selectElement.dispatchEvent(event);
  }

  function handleKeydown(event) {
    if (event.key === "Escape") {
      isOpen = false;
    }
  }

  // Close dropdown when clicking outside
  function handleClickOutside(event) {
    if (selectElement && !selectElement.contains(event.target)) {
      isOpen = false;
    }
  }
</script>

<svelte:window on:click={handleClickOutside} on:keydown={handleKeydown} />

<div
  class="relative inline-block min-w-[100%]"
  class:opacity-50={disabled}
  bind:this={selectElement}
>
  <button
    type="button"
    class="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-lg flex items-center justify-between cursor-pointer text-base text-slate-900 transition-all duration-200 hover:border-slate-300 hover:bg-slate-50 focus:outline-none disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
    class:border-blue-500={isOpen}
    class:rounded-b-none={isOpen}
    on:click={toggleDropdown}
    {disabled}
    aria-haspopup="listbox"
    aria-expanded={isOpen}
  >
    <span class="flex-1 text-left">
      {value || placeholder}
    </span>
    <svg
      class="ml-2 w-5 h-5 text-slate-500 transition-transform duration-200"
      class:rotate-180={isOpen}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path
        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
      />
    </svg>
  </button>

  <!-- focus:border-[#FFD700FF] focus:ring-4 focus:ring-[#FFD700FF] border-[#FFD700FF] -->

  {#if isOpen}
    <ul
      class="absolute top-full left-0 right-0 bg-white border-2 border-t-0 rounded-b-lg list-none m-0 p-0 z-50 shadow-lg"
      role="listbox"
    >
      {#each normalizedOptions as option}
        <li>
          <button
            type="button"
            class="w-full px-4 py-3 bg-none border-none text-left cursor-pointer text-base text-slate-900 transition-colors duration-150 hover:bg-slate-100 focus:outline-none focus:bg-slate-200"
            class:bg-[#FFD700FF]={value === option.value}
            class:text-black={value === option.value}
            class:hover:bg-[#ffd90076]={value === option.value}
            on:click={() => selectOption(option)}
            role="option"
            aria-selected={value === option.value}
          >
            {option.label}
          </button>
        </li>
      {/each}
    </ul>
  {/if}
</div>

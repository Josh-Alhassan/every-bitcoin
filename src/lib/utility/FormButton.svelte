<script>
  // @ts-nocheck
  import { createEventDispatcher } from "svelte";

  export let type = "button";
  export let fontWeight = "400";
  export let backgroundColor = "#ffd700";
  export let color = "#564900";

  const dispatch = createEventDispatcher();

  function handleClick(event) {
    dispatch("click", event);
  }
</script>

<button
  {type}
  class={`w-full py-3 font-['Handlee'] text-lg leading-7 rounded-md mb-[41px] cursor-pointer transition-colors duration-200 hover:bg-[rgb(90,77,3)] hover:text-white border-none`}
  style={`font-weight: ${fontWeight}; background-color: ${backgroundColor}; color: ${color}`}
  on:click={handleClick}
  {...$$restProps}
>
  <slot />
</button>

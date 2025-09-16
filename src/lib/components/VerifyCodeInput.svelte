<script>
  import { createEventDispatcher } from "svelte";

  const dispatch = createEventDispatcher();

  let code = ["", "", "", "", "", ""]; // 6-digit code
  // @ts-ignore
  let inputs = [];

  // Handle input changes
  // @ts-ignore
  function handleInput(e, index) {
    const value = e.target.value.replace(/[^0-9]/g, ""); // Only numbers
    code[index] = value;

    // Auto move to next input if filled
    if (value && index < inputs.length - 1) {
      // @ts-ignore
      inputs[index + 1].focus();
    }

    dispatch("change", code.join(""));
  }

  // Handle backspace
  // @ts-ignore
  function handleKeyDown(e, index) {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      // @ts-ignore
      inputs[index - 1].focus();
    }
  }
</script>

<div class="flex gap-2 justify-center">
  {#each code as digit, i}
    <input
      type="text"
      maxlength="1"
      class="w-[40px] h-[50px] text-center text-[1.2rem] border border-[#cccccc] rounded-[5px] focus:outline-none focus:border-[#FFD700FF] focus:shadow-[0_0_3px_rgb(255, 215, 0.6)]"
      bind:this={inputs[i]}
      bind:value={code[i]}
      on:input={(e) => handleInput(e, i)}
      on:keydown={(e) => handleKeyDown(e, i)}
      autofocus
    />
  {/each}
</div>

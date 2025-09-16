<script>
  /**
   * Amount to display (string or number).
   * Example: "$20.11" or "₿0.005"
   */
  export let amount;

  /**
   * Optional CSS class to extend styling
   */
  export let className = "";

  /**
   * Optional HTML tag (default: h2)
   * This makes it flexible in semantic contexts
   */
  export let tag = "h2";
</script>

<svelte:element
  this={tag}
  class={`text-[36px] font-bold text-[#171a1f] my-5 ${className}`}
>
  {amount}
</svelte:element>

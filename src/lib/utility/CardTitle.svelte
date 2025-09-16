<script>
  export let text = ""; // Required title text
  export let tag = "h3"; // Optional HTML tag (default: h3)
  export let fontSize = "24"; // Optional extra classes
</script>

<svelte:element
  this={tag}
  class="font-bold text-[#171a1f] font-['Handlee'] m-0"
  style={`font-size: ${fontSize}px;`}
>
  {text}
</svelte:element>

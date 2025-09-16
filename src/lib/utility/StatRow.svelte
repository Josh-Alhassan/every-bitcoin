<script>
  export let icon; // SVG path or inline SVG markup
  export let text = "";
  export let color = "#5c6fadff"; // default text color
</script>

<div class="mt-[14px] flex items-center gap-[3px]" style="color: {color}">
  <div class="flex items-center gap-[5px]">
    {@html icon}
  </div>
  <p>{text}</p>
</div>

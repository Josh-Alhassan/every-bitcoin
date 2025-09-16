<script lang="ts">
  export let message: string =
    "Your wallet address is expected to be credited in few seconds, subject to notification by the Wallet Provider.";

  // optional props for reusability
  export let align: "left" | "center" | "right" = "center";
  export let color: string = "text-gray-500"; // Tailwind text color class
  export let size: string = "text-sm"; // Tailwind text size class
</script>

<div class={`${color} ${size} text-${align}`}>
  {message}
</div>

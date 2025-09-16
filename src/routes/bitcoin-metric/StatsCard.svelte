<script>
  export let title = "Total invested"; // card heading
  export let amount = "$5000"; // main value
  export let amountColor = "#333333ff"; // default amount text color
  export let width = "100%";
  export let fontWeight = "400"; // font weight for the amount
</script>

<div
  class="p-4 rounded-[10px] border border-[#dee1e6] shadow-sm"
  style={`width: ${width}`}
>
  <h4
    class="font-['Handlee'] text-sm leading-5 text-[#666666]"
    style={`font-weight: ${fontWeight}`}
  >
    {title}
  </h4>
  <p class="text-xl leading-7 font-bold" style={`color: ${amountColor}`}>
    {amount}
  </p>
</div>

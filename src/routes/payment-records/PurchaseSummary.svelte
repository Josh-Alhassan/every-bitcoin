<script lang="ts">
  export let amount: string; // e.g: "901 SAT"
  export let label: string = "You purchased";
  export let iconSize: number = 32;
  export let iconColor: string = "#FFD700";
</script>

<div class="purchase-summary flex flex-col items-center gap-2">
  <div class="ligntning svg">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={iconSize}
      height={iconSize}
      fill={iconColor}
      viewBox="0 0 256 256"
      ><path
        d="M215.79,118.17a8,8,0,0,0-5-5.66L153.18,90.9l14.66-73.33a8,8,0,0,0-13.69-7l-112,120a8,8,0,0,0,3,13l57.63,21.61L88.16,238.43a8,8,0,0,0,13.69,7l112-120A8,8,0,0,0,215.79,118.17ZM109.37,214l10.47-52.38a8,8,0,0,0-5-9.06L62,132.71l84.62-90.66L136.16,94.43a8,8,0,0,0,5,9.06l52.8,19.8Z"
      ></path></svg
    >
  </div>

  <span class="text-[16px] font-light text-[#565D6DFF] block">
    {label}
  </span>
  <h2 class="text-3xl font-bold">{amount}</h2>
</div>

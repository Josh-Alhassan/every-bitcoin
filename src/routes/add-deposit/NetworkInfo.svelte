<script>
  export let networkName = "BNB Smart Chain (BEP20)";
  export let contractInfo = "***97955";
  export let arrowIcon = "/lib/assets/ArrowRightLeft-Outlined.svg";
  export let label = "Network";
</script>

<div class="bg-white rounded-lg shadow-md p-4 mb-8">
  <!-- Label -->
  <div class="flex items-center gap-2 mb-2">
    <p class="text-gray-700 text-xs">{label}</p>
    <!-- Example arrow icon (could be slotted later) -->
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      fill="currentColor"
      viewBox="0 0 256 256"
      class="text-gray-500"
    >
      <path
        d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"
      />
    </svg>
  </div>

  <!-- Content -->
  <div class="flex justify-between items-start">
    <div>
      <h2 class="font-bold text-base">{networkName}</h2>
      <p class="text-sm text-gray-700">
        * Contract Information <span class="font-bold">{contractInfo}</span>
      </p>
    </div>
    <img src={arrowIcon} alt="Exchange rate arrow" class="w-5 h-5" />
  </div>
</div>

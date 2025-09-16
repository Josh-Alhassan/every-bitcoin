<script lang="ts">
  export let coin: string; // "BTC"
  export let account: string; // "jeremy@bitnob.io"
  export let equivalent: string; // "+$1.00 USD (908 SAT)"
</script>

<div>
  <h2 class="text-sm text-[14px] font-bold text-[ #565D6DFF]">
    Receiving Account
  </h2>

  <div class="bg-[#FAFAFBFF] p-5 flex items-center gap-4 rounded-[14px]">
    <div
      class="text-[#FFD700FF] bg-black rounded-[12px] inline-block py-2 px-4"
    >
      {coin}
    </div>
    <!-- User email and amount transferred -->
    <div>
      <p class="font-bold text-md">{account}</p>
      <span class="font-light">{equivalent}</span>
    </div>
  </div>
</div>

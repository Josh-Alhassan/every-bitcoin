<script>
  // @ts-nocheck

  import "../../app.css";
  import FormLabel from "$lib/utility/FormLabel.svelte";
  import FormInput from "$lib/utility/FormInput.svelte";
  import FormButton from "$lib/utility/FormButton.svelte";
  import { goto } from "$app/navigation";
  import CustomSelect from "$lib/utility/CustomSelect.svelte";

  const amountOptions = ["$1"];
  let selectedAmount = amountOptions[0];

  const complexOptions = [
    { value: "Daily", label: "Daily (Every day)" },
    { value: "Weekly", label: "Weekly (Every 7 days)" },
    { value: "Monthly", label: "Monthly (Every 30 days)" },
  ];
  let selectedOption = complexOptions[0].value;

  // let frequency = "Daily";
  let errorMsg = "";

  function startInvesting() {
    goto("/auth");
  }
</script>

<section class="max-w-[400px] mx-auto text-center">
  <h2
    class="text-2xl leading-8 font-bold text-[#171a1f] mb-[7px] font-[var(--font-family)]"
  >
    Invest {selectedAmount} in Bitcoin {selectedOption
      ? `${selectedOption}`
      : ""}
  </h2>
  <p class="text-sm leading-6 font-normal text-[#565d6d] max-w-[320px] mx-auto">
    Grow your Bitcoin steadily with dollar-cost averaging
  </p>

  <div class="flex flex-col items-start">
    <FormLabel text="Amount" />

    <CustomSelect
      bind:value={selectedAmount}
      options={amountOptions}
      placeholder="Select amount"
      disabled={false}
      on:change={(e) => {
        amount = e.detail.value;
      }}
    />
  </div>

  <div class="flex flex-col my-4 items-start">
    <FormLabel text="Frequency" forId="frequency" />
    <CustomSelect
      bind:value={selectedOption}
      options={complexOptions}
      placeholder="Choose schedule"
    />
  </div>

  <FormButton on:click={startInvesting}>Start Investing</FormButton>
</section>

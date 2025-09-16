<script lang="ts">
  // @ts-nocheck
  import { onMount } from "svelte";
  import "../../app.css";
  import PurchaseSummary from "./PurchaseSummary.svelte";
  import ReceivingAccount from "./ReceivingAccount.svelte";
  import InfoNotice from "./InfoNotice.svelte";
  import TransactionDetails from "./TransactionDetails.svelte";
  import NetworkInfo from "./NetworkInfo.svelte";
  import FormButton from "$lib/utility/FormButton.svelte";

  const lightningData = [
    { label: "Network", value: "Lightning" },
    { label: "Address", value: "jeremy@bitnob.io", copyable: true },
    {
      label: "Hash",
      value: "68a5c31f180bd7a32667991a68a5c31f180bd7a32667991a",
      copyable: true,
      truncate: true,
      maxLength: 24,
    },
    {
      label: "Payment Request",
      value: "68a5c31f180bd7a32667991a68a5c31f180bd7a32667991a",
      copyable: true,
      truncate: true,
      maxLength: 24,
    },
  ];

  const txDetails = [
    { label: "BTC Price", value: "$118,000 USD" },
    { label: "Amount spent", value: "$1.00 USD" },
    { label: "Paid out", value: "901 SAT" },
    { label: "Fee", value: "0 SAT ($0)" },
  ];

  // Default values
  let amount = "901 SAT";
  let label = "You Purchased";
  let isLoading = true;

  // Mock API response function
  const mockApiResponse = () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          amount: "1,250 SAT",
          label: "You Successfully Purchased",
          btcPrice: "$119,500 USD",
          amountSpent: "$1.50 USD",
          paidOut: "1,250 SAT",
          fee: "2 SAT ($0.24)",
          account: "jeremy@bitnob.io",
          equivalent: "+$1.50 USD (1,250 SAT)",
          hash: "7b9e4f2c891ad3b567889c2a7b9e4f2c891ad3b567889c2a",
          paymentRequest:
            "lnbc15u1p3xnhl2pp5jptserfk3zk4qy42dlq9xzpu9n7rce97aj3n7d0egdj54cd4",
        });
      }, 1500); // Simulate 1.5 second API delay
    });
  };

  // Function to close the page/modal
  const closePage = () => {
    // Option 1: Close the current window/tab (works if opened via JavaScript)
    // if (window.opener) {
    //   window.close();
    // } else {
    //   // Option 2: Navigate back in history
    //   window.history.back();
    // }

    // Option 3: If this is a modal/overlay, you could dispatch a custom event
    const closeEvent = new CustomEvent("closePage");
    window.dispatchEvent(closeEvent);

    // Option 4: For SPA routing, you might want to navigate to a specific route
    // import { goto } from '$app/navigation';
    // goto('/dashboard');
  };

  // Fetch data from mock API when component is mounted
  onMount(async () => {
    try {
      const data = await mockApiResponse();

      // Update component data with API response
      amount = data.amount;
      label = data.label;

      // Update transaction details with new data
      txDetails[0].value = data.btcPrice;
      txDetails[1].value = data.amountSpent;
      txDetails[2].value = data.paidOut;
      txDetails[3].value = data.fee;

      isLoading = false;
    } catch (error) {
      console.error("Error fetching purchase summary:", error);
      isLoading = false;
    }
  });
</script>

<section class="section">
  <div class="flex justify-end mb-8">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="32"
      height="32"
      fill="#FFD700FF"
      viewBox="0 0 256 256"
      class="cursor-pointer hover:fill-red-500 transition-colors duration-200"
      on:click={closePage}
      on:keydown={(e) => e.key === "Enter" && closePage()}
      tabindex="0"
      role="button"
      aria-label="Close page"
    >
      <path
        d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"
      />
    </svg>
  </div>

  {#if isLoading}
    <div class="flex justify-center items-center py-8">
      <div
        class="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"
      ></div>
      <span class="ml-2">Loading purchase details...</span>
    </div>
  {:else}
    <PurchaseSummary {amount} {label} />
    <div class="mt-6">
      <ReceivingAccount
        coin="BTC"
        account="jeremy@bitnob.io"
        equivalent="+$1.50 USD (1,250 SAT)"
      />
    </div>
    <div class="mt-[35px]">
      <InfoNotice
        message="Your wallet address is expected to be credited in few seconds, subject to notification by the Wallet Provider."
      />
    </div>

    <div class="mt-[21px]">
      <TransactionDetails
        title="Why hasn't my purchase arrived?"
        {txDetails}
        details={txDetails}
      />
      <NetworkInfo
        items={lightningData}
        on:copy={(e) => console.log("Copied:", e.detail)}
      />
    </div>

    <div class="mt-[64px]">
      <FormButton type="submit" backgroundColor="#9095A1FF" color="#FFFFFF">
        Report this
      </FormButton>
    </div>
  {/if}
</section>

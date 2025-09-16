<script>
  import PurchaseItemCard from "$lib/components/PurchaseItemCard.svelte";

  import { goto } from "$app/navigation";
  import { onMount } from "svelte";

  // @ts-nocheck
  import "../../app.css";
  import PurchaseSummary from "../payment-records/PurchaseSummary.svelte";
  import ReceivingAccount from "../payment-records/ReceivingAccount.svelte";
  import TransactionDetails from "../payment-records/TransactionDetails.svelte";
  import NetworkInfo from "../payment-records/NetworkInfo.svelte";
  import InfoNotice from "../payment-records/InfoNotice.svelte";

  const arrowUpIcon = `
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#10B981FF" viewBox="0 0 256 256">
      <path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"></path>
    </svg>
  `;

  // Modal state
  let showModal = false;
  let selectedTransaction = null;

  // Mock transaction data
  const purchaseData = [
    {
      id: 1,
      amount: "$100",
      investLabel: "Invested",
      investDate: "Today",
      assetIcon: arrowUpIcon,
      assetAmount: "+5000 SAT",
      priceUnit: "@ $5,100",
      receiptData: {
        transactionId: "TX123456789",
        timestamp: "2025-08-28 14:30:25",
        network: "Lightning",
        address: "jeremy@bitnob.io",
        hash: "68a5c31f180bd7a32667991a68a5c31f180bd7a32667991a",
        paymentRequest:
          "lnbc50u1p3xnhl2pp5jptserfk3zk4qy42dlq9xzpu9n7rce97aj3n",
        btcPrice: "$51,000 USD",
        amountSpent: "$100.00 USD",
        paidOut: "5000 SAT",
        fee: "5 SAT ($2.55)",
        status: "Failed",
      },
    },
    {
      id: 2,
      amount: "$100",
      investLabel: "Invested",
      investDate: "Yesterday",
      assetIcon: arrowUpIcon,
      assetAmount: "+5000 SAT",
      priceUnit: "@ $49,200",
      receiptData: {
        transactionId: "TX987654321",
        timestamp: "2025-08-27 16:45:10",
        network: "Lightning",
        address: "jeremy@bitnob.io",
        hash: "7b9e4f2c891ad3b567889c2a7b9e4f2c891ad3b567889c2a",
        paymentRequest:
          "lnbc50u1p3xnhl2pp5jptserfk3zk4qy42dlq9xzpu9n7rce97aj4n",
        btcPrice: "$49,200 USD",
        amountSpent: "$100.00 USD",
        paidOut: "5000 SAT",
        fee: "3 SAT ($1.48)",
        status: "Completed",
      },
    },
    {
      id: 3,
      amount: "$100",
      investLabel: "Invested",
      investDate: "Friday: 3 PM",
      assetIcon: arrowUpIcon,
      assetAmount: "+6200 SAT",
      priceUnit: "@ $48,700",
      receiptData: {
        transactionId: "TX456789123",
        timestamp: "2025-08-23 15:20:45",
        network: "Lightning",
        address: "jeremy@bitnob.io",
        hash: "9f1e2d3c4b5a6789abcdef0123456789abcdef0123456789",
        paymentRequest:
          "lnbc62u1p3xnhl2pp5jptserfk3zk4qy42dlq9xzpu9n7rce97aj5n",
        btcPrice: "$48,700 USD",
        amountSpent: "$100.00 USD",
        paidOut: "6200 SAT",
        fee: "4 SAT ($1.95)",
        status: "Completed",
      },
    },
  ];

  function handlePurchaseHistory() {
    goto("/purchasehistory");
  }

  function openTransactionModal(transaction) {
    selectedTransaction = transaction;
    showModal = true;
    // Prevent body scroll when modal is open
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    showModal = false;
    selectedTransaction = null;
    // Restore body scroll
    document.body.style.overflow = "unset";
  }

  function handleModalKeydown(event) {
    if (event.key === "Escape") {
      closeModal();
    }
  }

  function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
      console.log("Copied to clipboard:", text);
      // You could show a toast notification here
    });
  }

  function truncateString(str, maxLength) {
    if (str.length <= maxLength) return str;
    return str.substring(0, maxLength) + "...";
  }

  // Function to close the page/modal
  const closePage = () => {
    // Option 3: If this is a modal/overlay, you could dispatch a custom event
    const closeEvent = new CustomEvent("closePage");
    window.dispatchEvent(closeEvent);
  };

  // Clean up body overflow when component is destroyed
  onMount(() => {
    return () => {
      document.body.style.overflow = "unset";
    };
  });
</script>

<section class="shadow-md p-4 rounded-[10px] bg-[#F8F9FAFF]">
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
  <p
    on:click={handlePurchaseHistory}
    class="block text-2xl text-center mt-[21px] text-[#E3C100FF] cursor-pointer hover:text-[#D4B000FF] transition-colors"
  >
    All purchases
  </p>

  <div>
    {#each purchaseData as transaction}
      <!-- svelte-ignore a11y_click_events_have_key_events -->
      <!-- svelte-ignore a11y_no_static_element_interactions -->
      <div
        on:click={() => openTransactionModal(transaction)}
        class="cursor-pointer hover:opacity-80 transition-opacity"
      >
        <PurchaseItemCard
          amount={transaction.amount}
          investLabel={transaction.investLabel}
          investDate={transaction.investDate}
          assetIcon={transaction.assetIcon}
          assetAmount={transaction.assetAmount}
          priceUnit={transaction.priceUnit}
        />
      </div>
    {/each}
  </div>
</section>

<!-- Modal -->
{#if showModal && selectedTransaction}
  <!-- Modal Backdrop -->
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div
    class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
    on:click={closeModal}
    on:keydown={handleModalKeydown}
    tabindex="-1"
  >
    <!-- Modal Content -->
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div
      class="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl"
      on:click|stopPropagation
    >
      <!-- Modal Header -->
      <div class="flex justify-between items-center p-6 border-b">
        <h2 class="text-2xl font-bold text-gray-800">Transaction Receipt</h2>
        <button
          on:click={closeModal}
          class="text-gray-500 hover:text-red-500 transition-colors"
          aria-label="Close modal"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="currentColor"
            viewBox="0 0 256 256"
          >
            <path
              d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"
            />
          </svg>
        </button>
      </div>

      <!-- Modal Body -->
      <div class="p-6 space-y-6">
        <!-- Purchase Summary Component -->
        <PurchaseSummary
          amount={selectedTransaction.assetAmount}
          label="You Successfully Purchased"
        />

        <!-- Transaction Status -->
        <div
          class="flex items-center justify-center space-x-2 p-3 bg-green-100 rounded-lg"
        >
          <div class="w-3 h-3 bg-green-500 rounded-full"></div>
          <span class="text-green-800 font-semibold"
            >{selectedTransaction.receiptData.status}</span
          >
        </div>

        <!-- Receiving Account Component -->
        <div class="mt-6">
          <ReceivingAccount
            coin="BTC"
            account={selectedTransaction.receiptData.address}
            equivalent={selectedTransaction.amount}
          />
        </div>

        <!-- Transaction Details Component -->
        <div class="mt-[21px]">
          <TransactionDetails
            title="Transaction Details"
            details={[
              {
                label: "Transaction ID",
                value: truncateString(
                  selectedTransaction.receiptData.transactionId,
                  16
                ),
              },
              {
                label: "Date & Time",
                value: selectedTransaction.receiptData.timestamp,
              },
              {
                label: "BTC Price",
                value: selectedTransaction.receiptData.btcPrice,
              },
              {
                label: "Amount Spent",
                value: selectedTransaction.receiptData.amountSpent,
              },
              {
                label: "Paid Out",
                value: selectedTransaction.receiptData.paidOut,
              },
              { label: "Fee", value: selectedTransaction.receiptData.fee },
            ]}
          />
        </div>

        <!-- Network Info Component -->
        <NetworkInfo
          items={[
            {
              label: "Network",
              value: selectedTransaction.receiptData.network,
            },
            {
              label: "Address",
              value: selectedTransaction.receiptData.address,
              copyable: true,
            },
            {
              label: "Hash",
              value: selectedTransaction.receiptData.hash,
              copyable: true,
              truncate: true,
              maxLength: 24,
            },
            {
              label: "Payment Request",
              value: selectedTransaction.receiptData.paymentRequest,
              copyable: true,
              truncate: true,
              maxLength: 24,
            },
          ]}
          on:copy={(e) => console.log("Copied:", e.detail)}
        />

        <!-- Info Notice Component -->
        <div class="mt-[35px]">
          <InfoNotice
            message="Your wallet address has been credited successfully. Transaction is complete and confirmed on the network."
          />
        </div>
      </div>

      <!-- Modal Footer -->
      <div class="px-6 py-4 border-t bg-gray-50 rounded-b-lg">
        <button
          on:click={closeModal}
          class="w-full bg-gray-600 hover:bg-gray-700 text-white py-3 px-4 rounded-lg transition-colors font-semibold"
        >
          Close Receipt
        </button>
      </div>
    </div>
  </div>
{/if}

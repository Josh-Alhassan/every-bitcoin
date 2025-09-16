<script lang="ts">
  import "../../app.css";
  import Header from "$lib/components/Header.svelte";
  import InfoBox from "../capital-strength/InfoBox.svelte";
  import QrCard from "./QrCard.svelte";
  import NetworkInfo from "./NetworkInfo.svelte";
  import DepositAddress from "./DepositAddress.svelte";
  import NetworkCard from "./NetworkCard.svelte";

  import img2 from "../../lib/assets/img-1.png";
  import arrow from "../../lib/assets/ArrowRightLeft-Outlined.svg";

  // Smart chain assets data
  interface SmartChainAsset {
    id: string;
    name: string;
    symbol: string;
    network: string;
    confirmations: number;
    minDeposit: string;
    arrival: string;
    icon: string;
    contractAddress: string;
    isActive: boolean;
  }

  const smartChainAssets: SmartChainAsset[] = [
    {
      id: "1",
      name: "Tether USD",
      symbol: "USDT",
      network: "Ethereum (ERC-20)",
      icon: "₮",
      contractAddress: "0xdac17f958d2ee523a2206206994597c13d831ec7",
      isActive: true,
      confirmations: 6,
      minDeposit: "0.001 USDT",
      arrival: "2 mins",
    },
    {
      id: "2",
      name: "Tether USD",
      symbol: "USDT",
      network: "Binance Smart Chain (BEP-20)",
      icon: "₮",
      contractAddress: "0x55d398326f99059ff775485246999027b3197955",
      isActive: true,
      confirmations: 5,
      minDeposit: "0.01 USDT",
      arrival: "1 mins",
    },
    {
      id: "3",
      name: "Tether USD",
      symbol: "USDT",
      network: "Polygon (MATIC)",
      icon: "₮",
      contractAddress: "0xc2132d05d31c914a87c6611c10748aeb04b58e8f",
      isActive: true,
      confirmations: 1,
      minDeposit: "0.001 USDT",
      arrival: "1 mins",
    },
    {
      id: "4",
      name: "Tether USD",
      symbol: "USDT",
      network: "Avalanche (AVAX)",
      icon: "₮",
      contractAddress: "0x9702230a8ea53601f5cd2dc00fdbc13d4df4a8c7",
      isActive: true,
      confirmations: 1,
      minDeposit: "0.000001 USDT",
      arrival: "1 mins",
    },
    {
      id: "5",
      name: "Tether USD",
      symbol: "USDT",
      network: "Arbitrum One",
      icon: "₮",
      contractAddress: "0xfd086bc7cd5c481dcc9c85ebe478a1c0b69fcbb9",
      isActive: true,
      confirmations: 1,
      minDeposit: "0.001 USDT",
      arrival: "1 mins",
    },
    {
      id: "6",
      name: "Tether USD",
      symbol: "USDT",
      network: "Optimism",
      icon: "₮",
      contractAddress: "0x94b008aa00579c1307b0ef2c499ad98a8ce58e58",
      isActive: false,
      confirmations: 1,
      minDeposit: "0.001 USDT",
      arrival: "1 mins",
    },
    {
      id: "7",
      name: "Tether USD",
      symbol: "USDT",
      network: "Aptos",
      icon: "₮",
      contractAddress: "0x94b008aa00579c1307b0ef2c499ad98a8ce58e58",
      isActive: false,
      confirmations: 1,
      minDeposit: "0.000001 USDT",
      arrival: "1 mins",
    },
  ];

  // Popup state
  let showNetworkPopup: boolean = false;
  let selectedAsset: SmartChainAsset = smartChainAssets[0];

  function openNetworkPopup(): void {
    showNetworkPopup = true;
  }

  function closeNetworkPopup(): void {
    showNetworkPopup = false;
  }

  function selectAsset(asset: SmartChainAsset): void {
    if (asset.isActive) {
      selectedAsset = asset;
      showNetworkPopup = false;
      console.log("Selected asset:", asset);
    }
  }

  function handleBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      closeNetworkPopup();
    }
  }

  function handleKeydown(event: KeyboardEvent): void {
    if (event.key === "Escape") {
      closeNetworkPopup();
    }
  }

  function handleNetworkCardClick(asset: SmartChainAsset): void {
    selectAsset(asset);
  }
</script>

<svelte:window on:keydown={handleKeydown} />

<Header title="Deposit USDT" showBack={true} backHref="/dashboard" />
<div class="section">
  <InfoBox
    message="Don't have USDT? You can buy USDT from our recommended exchanges."
    learnMore="Learn more"
    linkColor="#FFA836"
    marginTop="0"
    marginBottom="32px"
  />

  <QrCard imgSrc={img2} alt="Deposit QR">
    <button slot="overlay" style="color:white; font-size:18px;">$</button>
  </QrCard>

  <!-- Make NetworkInfo clickable -->
  <div
    on:click={openNetworkPopup}
    on:keydown={(e) => e.key === "Enter" && openNetworkPopup()}
    role="button"
    tabindex="0"
    class="cursor-pointer"
    aria-label="Select network"
  >
    <NetworkInfo
      contractInfo={selectedAsset.contractAddress
        ? selectedAsset.contractAddress.slice(0, 8) + "..."
        : "***12345"}
      arrowIcon={arrow}
      networkName={selectedAsset.network || "Select Network"}
    />
  </div>

  <DepositAddress
    address={selectedAsset.contractAddress ||
      "0x328ed1812a161b91f2bffaf8984160c29787cf45"}
    label="Address"
    on:copied={(e) => console.log("Copied:", e.detail.value)}
  />
</div>

<!-- Network Selection Popup -->
{#if showNetworkPopup}
  <!-- svelte-ignore a11y_interactive_supports_focus -->
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <div
    class="fixed inset-0 bg-black bg-opacity-50 flex items-end justify-center z-50"
    on:click={handleBackdropClick}
    role="dialog"
    aria-modal="true"
    aria-labelledby="network-popup-title"
  >
    <div
      class="bg-white w-full max-w-md rounded-t-3xl max-h-[80vh] overflow-hidden animate-slide-up"
    >
      <!-- Popup Header -->
      <div class="sticky top-0 bg-white border-b border-gray-100 p-4">
        <div class="flex items-center justify-between">
          <h2 id="network-popup-title" class="text-lg font-bold text-gray-900">
            Select Network
          </h2>
          <button
            on:click={closeNetworkPopup}
            class="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
            aria-label="Close popup"
          >
            <svg
              class="w-5 h-5 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
          </button>
        </div>
      </div>

      <!-- Network List -->
      <div class="overflow-y-auto max-h-[60vh] p-4 space-y-3">
        {#each smartChainAssets as asset (asset.id)}
          <div
            class="cursor-pointer"
            class:opacity-50={!asset.isActive}
            on:click={() => handleNetworkCardClick(asset)}
            on:keydown={(e) =>
              e.key === "Enter" && handleNetworkCardClick(asset)}
            role="button"
            tabindex="0"
            aria-label="Select {asset.network}"
          >
            <NetworkCard
              name={asset.network}
              confirmations={asset.confirmations}
              minDeposit={asset.minDeposit}
              arrival={asset.arrival}
              selectable={true}
              selected={selectedAsset.id === asset.id}
              disabled={!asset.isActive}
            />
          </div>
        {/each}

        <InfoBox
          message="Please note that only supported networks on Every Bitcoin are shown, if you deposit via another network your assets may be lost."
          bgColor="#F2F2F7FF"
          marginTop="16px"
        />
      </div>

      <!-- Bottom padding for better UX -->
      <div class="h-4"></div>
    </div>
  </div>
{/if}

<style>
  .cursor-pointer {
    cursor: pointer;
  }

  @keyframes slide-up {
    from {
      transform: translateY(100%);
    }
    to {
      transform: translateY(0);
    }
  }

  .animate-slide-up {
    animation: slide-up 0.3s ease-out;
  }
</style>

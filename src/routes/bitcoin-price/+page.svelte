<script lang="ts">
  import "../../app.css";
  import Header from "$lib/components/Header.svelte";
  import CapitalAmount from "$lib/utility/CapitalAmount.svelte";
  import FormButton from "$lib/utility/FormButton.svelte";
  import { goto } from "$app/navigation";
  import { onMount } from "svelte";

  // Types
  interface PriceData {
    timestamp: number;
    price: number;
  }

  interface TimeFrame {
    label: string;
    value: string;
    days: number;
  }

  // Props
  export let currentPrice: number = 117732.5;
  export let priceChange: number = 0.2;

  // Time frame options
  const timeFrames: TimeFrame[] = [
    { label: "1D", value: "1d", days: 1 },
    { label: "1W", value: "1w", days: 7 },
    { label: "1M", value: "1m", days: 30 },
    { label: "1Y", value: "1y", days: 365 },
    { label: "5Y", value: "5y", days: 1825 },
  ];

  let selectedTimeFrame: string = "1d";
  let chartContainer: HTMLDivElement;
  let svgElement: SVGSVGElement;

  // Generate mock price data based on the pattern shown in the image
  function generateMockData(days: number): PriceData[] {
    const data: PriceData[] = [];
    const now = Date.now();
    const basePrice = currentPrice;
    const points = Math.min(days * 24, 100); // Max 100 points for performance

    for (let i = 0; i < points; i++) {
      const timestamp =
        now - ((points - i) * (days * 24 * 60 * 60 * 1000)) / points;

      // Create volatility pattern similar to the image
      let volatility: number;
      if (days === 1) {
        // High volatility for 1D (matching the image pattern)
        volatility =
          Math.sin(i * 0.8) * 0.15 +
          Math.sin(i * 0.3) * 0.1 +
          Math.random() * 0.05;
      } else {
        // Lower volatility for longer periods
        volatility = Math.sin(i * 0.1) * 0.08 + Math.random() * 0.03;
      }

      const price = basePrice * (1 + volatility);
      data.push({ timestamp, price });
    }

    return data;
  }

  let chartData: PriceData[] = generateMockData(1);

  // Chart dimensions
  const chartWidth = 350;
  const chartHeight = 200;
  const padding = 20;

  // Calculate chart path
  $: chartPath = createChartPath(chartData);

  function createChartPath(data: PriceData[]): string {
    if (data.length === 0) return "";

    const minPrice = Math.min(...data.map((d) => d.price));
    const maxPrice = Math.max(...data.map((d) => d.price));
    const priceRange = maxPrice - minPrice || 1;

    const xStep = (chartWidth - padding * 2) / (data.length - 1);

    let path = "";

    data.forEach((point, index) => {
      const x = padding + index * xStep;
      const y =
        chartHeight -
        padding -
        ((point.price - minPrice) / priceRange) * (chartHeight - padding * 2);

      if (index === 0) {
        path += `M ${x} ${y}`;
      } else {
        path += ` L ${x} ${y}`;
      }
    });

    return path;
  }

  function selectTimeFrame(timeFrame: string): void {
    selectedTimeFrame = timeFrame;
    const selectedFrame = timeFrames.find((tf) => tf.value === timeFrame);
    if (selectedFrame) {
      chartData = generateMockData(selectedFrame.days);
    }
  }

  function formatPrice(price: number): string {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price);
  }

  function formatPriceChange(change: number): string {
    const sign = change >= 0 ? "+" : "";
    return `${sign}${change.toFixed(2)}%`;
  }

  onMount(() => {
    // Initial data load
    chartData = generateMockData(1);
  });

  function handleBackNav() {
    goto("/dashboard");
  }
</script>

<div class="w-full max-w-md mx-auto bg-white">
  <!-- Header -->
  <div class="flex items-center justify-between p-4 border-b border-gray-100">
    <button
      class="flex items-center text-gray-700 font-[handlee] font-bold"
      on:click={handleBackNav}
    >
      <svg
        class="w-6 h-6 mr-2"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M15 19l-7-7 7-7"
        ></path>
      </svg>
      Back
    </button>
    <h1 class="text-xl font-semibold font-[handlee] text-gray-900">
      Bitcoin Price
    </h1>
    <div class="w-8"></div>
  </div>

  <!-- Price Display -->
  <div class="p-6">
    <div class="mb-2">
      <span class="text-3xl font-[900] font-[handlee] text-gray-900">
        {formatPrice(currentPrice)}
      </span>
    </div>
    <div class="flex items-center">
      <span class=" text-sm font-medium">
        <span class="text-green-500">{formatPriceChange(priceChange)} </span> last
        24 hours
      </span>
    </div>
  </div>

  <!-- Chart -->
  <div class="px-6 mb-6">
    <div bind:this={chartContainer} class="relative">
      <svg
        bind:this={svgElement}
        width={chartWidth}
        height={chartHeight}
        viewBox="0 0 {chartWidth} {chartHeight}"
        class="w-full h-auto"
      >
        <!-- Chart line -->
        <path
          d={chartPath}
          fill="none"
          stroke="#FFD700FF"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </div>
  </div>

  <!-- Time Frame Buttons -->
  <div class="flex justify-center space-x-1 px-6 mb-8">
    {#each timeFrames as timeFrame}
      <button
        class="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
        class:bg-[#FFD700FF]={selectedTimeFrame === timeFrame.value}
        class:text-[#564900FF]={selectedTimeFrame === timeFrame.value}
        class:bg-gray-100={selectedTimeFrame !== timeFrame.value}
        class:text-gray-600={selectedTimeFrame !== timeFrame.value}
        class:hover:bg-[#FFD700FF]={selectedTimeFrame === timeFrame.value}
        class:hover:bg-gray-200={selectedTimeFrame !== timeFrame.value}
        on:click={() => selectTimeFrame(timeFrame.value)}
      >
        {timeFrame.label}
      </button>
    {/each}
  </div>

  <!-- Buy/Sell Button -->
  <div class="px-6 pb-6">
    <button
      class="w-full bg-[#FFD700FF] hover:bg-[#FFD700] text-[#564900FF] font-semibold py-4 px-6 rounded-xl transition-colors duration-200 font-[handlee]"
    >
      Buy and sell bitcoin
    </button>

    <!-- 
  <FormButton on:click={startInvesting}>Buy and Sell bitcoin</FormButton> -->
  </div>
</div>

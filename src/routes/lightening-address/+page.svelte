<script lang="ts">
  import "../../app.css";
  import Header from "$lib/components/Header.svelte";
  import InfoBox from "../capital-strength/InfoBox.svelte";
  import CardTitle from "$lib/utility/CardTitle.svelte";
  import FormButton from "$lib/utility/FormButton.svelte";
  import { goto } from "$app/navigation";
  import { lightningAddress } from "$lib/stores/lightningAddress";

  let newAddress: string = $lightningAddress;
  let isValidAddress: boolean = true;
  let errorMessage: string = "";

  // Simple address validation
  function validateAddress(address: string): boolean {
    // Basic validation for Bitcoin addresses (simplified)
    const onchainPattern = /^(bc1|[13])[a-zA-HJ-NP-Z0-9]{25,87}$/;
    const lightningPattern =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$|^lnbc[0-9a-z]+$/i;

    return (
      onchainPattern.test(address) ||
      lightningPattern.test(address) ||
      address.length > 20
    );
  }

  function handleInputChange(): void {
    isValidAddress = validateAddress(newAddress);
    if (!isValidAddress && newAddress.length > 0) {
      errorMessage = "Please enter a valid Bitcoin or Lightning address";
    } else {
      errorMessage = "";
    }
  }

  function handleSave(): void {
    if (validateAddress(newAddress) && newAddress.trim() !== "") {
      // Update the store
      lightningAddress.set(newAddress.trim());

      // Navigate back to wallet-address page
      goto("/wallet-address");
      console.log("Lightning address updated:", newAddress);
    } else {
      errorMessage = "Please enter a valid address";
      isValidAddress = false;
    }
  }

  function handleCancel(): void {
    // Reset to original value and go back
    newAddress = $lightningAddress;
    goto("/wallet-address");
  }
</script>

<Header title="Lightning Address" showBack={true} backHref="/wallet-address" />
<section class="section">
  <InfoBox
    message="Enter your new Bitcoin Lightning or Onchain address. Make sure the address is correct to avoid loss of funds."
    marginTop="0"
    marginBottom="24px"
  />

  <div class="mb-6">
    <CardTitle text="New Lightning Address" tag="h2" fontSize="16" />
  </div>

  <form on:submit|preventDefault={handleSave} class="space-y-6">
    <!-- Address Input -->
    <div class="space-y-2">
      <label for="address" class="block text-sm font-medium text-gray-700">
        Bitcoin Address
      </label>
      <textarea
        id="address"
        bind:value={newAddress}
        on:input={handleInputChange}
        placeholder="Enter your Bitcoin or Lightning address..."
        rows="3"
        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 resize-none text-sm"
        class:border-red-500={!isValidAddress && newAddress.length > 0}
        class:border-green-500={isValidAddress && newAddress.length > 0}
        required
      ></textarea>

      {#if errorMessage}
        <p class="text-red-500 text-xs mt-1">{errorMessage}</p>
      {/if}

      {#if isValidAddress && newAddress.length > 0}
        <p class="text-green-600 text-xs mt-1">✓ Valid address format</p>
      {/if}
    </div>

    <!-- Current Address Display -->
    <div class="bg-gray-50 p-4 rounded-lg">
      <p class="text-sm text-gray-600 mb-2">Current Address:</p>
      <p class="text-sm font-mono text-gray-900 break-words">
        {$lightningAddress}
      </p>
    </div>

    <!-- Action Buttons -->
    <div class="flex space-x-3 pt-4">
      <button
        type="button"
        on:click={handleCancel}
        class="flex-1 px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
      >
        Cancel
      </button>

      <FormButton
        type="submit"
        disabled={!isValidAddress ||
          newAddress.trim() === "" ||
          newAddress === $lightningAddress}
        backgroundColor={isValidAddress &&
        newAddress.trim() !== "" &&
        newAddress !== $lightningAddress
          ? "#FFD700"
          : "#9095A1FF"}
        foreColor="#000"
      >
        Save Address</FormButton
      >
    </div>
  </form>

  <!-- Address Format Help -->
  <div class="mt-8 p-4 bg-blue-50 rounded-lg">
    <h4 class="text-sm font-semibold text-blue-900 mb-2">
      Supported Address Formats:
    </h4>
    <ul class="text-xs text-blue-800 space-y-1">
      <li>• <strong>Lightning:</strong> user@domain.com or lnbc...</li>
      <li>• <strong>Segwit:</strong> bc1q... (recommended)</li>
      <li>• <strong>Legacy:</strong> 1... or 3...</li>
    </ul>
  </div>

  <InfoBox
    message="Don't have Lightning Address? You can download any our recommended Lightning Wallets."
    learnMore="Learn more"
    bgColor="#F2F2F7FF"
    color="#9E9E9EFF"
    linkColor="#333"
  />
</section>

<style>
  .section {
    padding: 1rem;
  }
</style>

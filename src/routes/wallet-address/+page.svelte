<script lang="ts">
  import "../../app.css";
  import Header from "$lib/components/Header.svelte";
  import InfoBox from "../capital-strength/InfoBox.svelte";
  import CardTitle from "$lib/utility/CardTitle.svelte";
  import FormButton from "$lib/utility/FormButton.svelte";
  import CardButton from "$lib/utility/CardButton.svelte";
  import { goto } from "$app/navigation";
  import { lightningAddress } from "$lib/stores/lightningAddress";

  function handlePageNavigation(): void {
    goto("/lightening-address");
    console.log("Receive Funds clicked!");
  }
</script>

<Header title="My Lightning Address" showBack={true} backHref="/dashboard" />

<section class="section">
  <InfoBox
    message="All your Bitcoin purchases will go to this address. Ensure it is correct to avoid loss of funds. This app accept both lightning and Onchain address."
    marginTop="0"
    marginBottom="24px"
  />

  <div class="mb-4">
    <CardTitle text="Default Lightning Address" tag="h2" fontSize="16" />
  </div>

  <div class="rounded-[10px] border border-[#FFD700] p-4 w-full">
    <h3 class="text-sm leading-5 font-bold text-[#565d6d] mb-[18px]">
      Lightening
    </h3>

    <p
      class="text-base leading-6 font-normal text-[#171a1f] w-full break-words mb-[50px]"
    >
      {$lightningAddress}
    </p>

    <div class="flex justify-end">
      <CardButton
        text="Change"
        onClick={handlePageNavigation}
        type="button"
        foreColor="#FFF"
        backgroundColor="#9095A1FF"
      />
    </div>
    <!-- <button
			class="copy-button"
			on:click={() => navigator.clipboard.writeText('bc1qxyz1234567890abcdefg...')}
		>
			Change
		</button> -->
  </div>
</section>

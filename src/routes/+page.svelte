<script>
  import DisclaimerBox from "$lib/components/DisclaimerBox.svelte";
  import InvestmentForm from "$lib/components/InvestmentForm.svelte";
  import CardButton from "$lib/utility/CardButton.svelte";
</script>

<!-- <Header title="Every Bitcoin PWA" /> -->

<section class="section">
  <div class="flex items-end justify-between mb-[70px]">
    <h1 class="text-2xl font-normal font-['Handlee']">Every Bitcoin</h1>
    <CardButton
      text="Login"
      on:Click={() => console.log("Login clicked!")}
      type="href"
      href="/login"
      backgroundColor="#1E1A00FF"
      foreColor="#FFD700FF"
    />
  </div>
  <InvestmentForm />
  <DisclaimerBox />
</section>

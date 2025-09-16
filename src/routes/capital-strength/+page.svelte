<script>
  import "../../app.css";
  import Header from "$lib/components/Header.svelte";
  import StatsGrid from "./StatsGrid.svelte";
  import InfoBox from "./InfoBox.svelte";
  import FormButton from "$lib/utility/FormButton.svelte";
  import InvestmentProgress from "./InvestmentProgress.svelte";
</script>

<Header title="Battery Life" showBack={true} backHref="/dashboard" />
<section class="section">
  <div class="capital-strength-progress-bar">
    <InvestmentProgress current={80} goal={365} currency="$" />
  </div>

  <StatsGrid />
  <InfoBox
    message="What this means: The 'battery life' shows how long you can keep buying Bitcoin with your current money for the next year. It’s based on your $1 daily investment. We suggest always keeping 80-100% of your money ready to grow your Bitcoin wealth over time."
    nextLine="Next step: Click 'Add Capital' to put more money in!"
  />
  <FormButton
    fontWeight="700"
    type="submit"
    className="form-btn"
    on:click={() => console.log("Button clicked!")}>Add Capital</FormButton
  >
</section>

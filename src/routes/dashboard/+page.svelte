<script>
  // @ts-nocheck

  import "../../app.css";
  import DashboardHeader from "./DashboardHeader.svelte";
  import CapitalCard from "./CapitalCard.svelte";

  import circleCheck from "$lib/assets/lucide-CircleCheckBig-Outlined.svg";
  import chartbar from "$lib/assets/chart-bar.svg";
  import InvestmentCard from "./InvestmentCard.svelte";
  import PurchaseHistory from "./PurchaseHistory.svelte";
  import { goto } from "$app/navigation";

  function handleAddCapital() {
    console.log("Add Capital Clicked");
    goto("/add-deposit");
  }

  function handleAddBitcoin() {
    console.log("Add Bitcoin Clicked");
  }
</script>

<!-- <Header title="" showBack={true} backHref="./auth" /> -->

<DashboardHeader />
<section class="section">
  <CapitalCard
    title="Capital"
    buttonText="Add Capital"
    buttonHref="/add-deposit"
    amount="$20.11"
    nextPurchaseText="Next purchase"
    nextPurchaseDate="26 Nov"
    onButtonClick={handleAddCapital}
    checkIcon={circleCheck}
    chartIcon={chartbar}
  />

  <InvestmentCard />

  <PurchaseHistory />

  <!-- Add more dashboard content here -->
</section>

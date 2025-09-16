<script>
  // @ts-nocheck

  import { goto } from "$app/navigation";
  import "../../app.css";
  import Header from "$lib/components/Header.svelte";
  import FormLabel from "$lib/utility/FormLabel.svelte";
  import FormButton from "$lib/utility/FormButton.svelte";
  import Label from "$lib/utility/label.svelte";
  import VerifyCodeInput from "$lib/components/VerifyCodeInput.svelte";

  import { onMount } from "svelte";

  let code = "";
  let codeError = "";
  let isCodeValid = false;

  // Handle the code change from verifyCodeInput

  function handleCodeChange(e) {
    code = e.detail; // `e.details` contains the joined digits

    // Example: real-time validation
    if (code.length === 6) {
      if (code === "123456") {
        codeError = "";
        isCodeValid = true;
      } else {
        codeError = "Invalid verification code";
        isCodeValid = false;
      }
    } else {
      codeError = "";
      isCodeValid = false;
    }
  }

  function handleVerify() {
    if (code.length !== 6) {
      codeError = "Please enter the 6-digit code";
      return;
    }
    if (codeError) return;

    // Todo: Vavigate to the next step or success
    alert("Code verified successfully!");
    // redirect to dashboard
    goto("/dashboard");
  }

  /**
   * @type {HTMLInputElement}
   */
  let inputRef;

  onMount(() => {
    inputRef.focus();
  });
</script>

<section>
  <Header title="Start investing" showBack={true} backHref="./auth" />

  <div class="section">
    <div class="text-center mb-4">
      <FormLabel text="Verify code" />
    </div>

    <!-- Listen for change from VerifyCodeInput -->
    <VerifyCodeInput
      on:change={handleCodeChange}
      autofocus
      bind:this={inputRef}
    />

    {#if codeError}
      <p class="text-red-500 text-[0.9rem] mt-2 text-center">{codeError}</p>
    {/if}
    <Label
      text="Check your email for the code sent."
      spanText="Resend code"
      onSpanClick={() => alert("Resend request triggered")}
      cooldown={15}
    />

    <FormButton on:click={handleVerify} disabled={!isCodeValid}
      >Verify</FormButton
    >
  </div>
</section>

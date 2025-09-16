<script>
  // @ts-nocheck

  import "../../app.css";
  // @ts-nocheck

  import Header from "$lib/components/Header.svelte";
  import FormInput from "$lib/utility/FormInput.svelte";
  import FormLabel from "$lib/utility/FormLabel.svelte";
  import FormButton from "$lib/utility/FormButton.svelte";
  import { goto } from "$app/navigation";

  export let email = "";
  export let emailError = "";
  export let showEmailError = false;

  export function validateEmail(e) {
    email = e.target.value;
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      emailError = "Invalid email address";
      showEmailError = true;
    } else {
      emailError = "";
      showEmailError = false;
    }
  }

  export function handleContinue() {
    if (!emailError && email) {
      goto("/verify");
    }
  }
</script>

<section>
  <Header title="Start investing" showBack={true} backHref="/" />

  <div class="section">
    <FormLabel text="Enter your email" />
    <FormInput
      type="email"
      placeholder="email@example.com "
      bind:value={email}
      onInput={validateEmail}
      error={emailError}
      showError={showEmailError}
    />

    <p
      class="font-['Handlee'] text-sm leading-5 font-normal text-[#565d6d] -mt-[17px] mb-[49px]"
    >
      We'll send you a confirmation email
    </p>
    <FormButton
      type="submit"
      disable={!!emailError || !email}
      on:click={handleContinue}>Continue</FormButton
    >
  </div>
</section>

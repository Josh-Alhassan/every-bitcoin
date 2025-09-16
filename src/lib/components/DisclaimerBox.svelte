<script>
  // Optional: allow for passing disclaimer text via props if needed
  export let content = `By starting, you will be asked to provide an email address which will be tied to your account. 
By opening an account you agree that any deposit made into your Capital amount can only be used 
to purchase Bitcoin. You're required to add your Lightning or Onchain wallet address to receive any Bitcoin purchased. 
Every Bitcoin does not provide a Bitcoin wallet service, it cannot be used to send, receive, or store Bitcoin.
  `;
</script>

<div
  class="mt-8 bg-[#f9f9f9] font-[Handlee] text-m text-justify text-[#555555] leading-[1.6] whitespace-pre-wrap"
>
  <p>{content}</p>
</div>

<script>
  export let text = "";
  export let forId = "";
</script>

<label
  class="text-sm leading-[1.5] font-bold text-[#171a1f] mb-[6px]"
  {...forId ? { for: forId } : {}}
>
  {text}
</label>

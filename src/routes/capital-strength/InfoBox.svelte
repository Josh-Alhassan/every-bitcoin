<script>
  import infoIcon from "../../lib/assets/Info-Outlined.svg";

  export let message = "";
  export let nextLine = "";
  export let fontFamily = "Handlee";
  export let fontSize = "14px";
  export let lineHeight = "20px";
  export let color = "#726100FF";
  export let bgColor = " #FFFADFFF";
  export let marginTop = "50px";
  export let marginBottom = "24px";
  export let learnMore = "";
  export let hLink = "";
  export let linkColor = "#9E9E9EFF";
</script>

<div>
  <div
    class="flex items-start gap-4 p-4 rounded-[10px] border border-[#dee1e6] shadow-sm font-bold text-[]"
    style="
      font-family: {fontFamily};
      font-size: {fontSize};
      line-height: {lineHeight};
      background-color: {bgColor};
      color: {color};
      margin-top: {marginTop};
      margin-bottom: {marginBottom};
  "
  >
    <div>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        fill={linkColor}
        viewBox="0 0 256 256"
        ><path
          d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z"
        ></path></svg
      >
    </div>
    <p>
      {message} <a href={hLink} style="color: {linkColor}">{learnMore}</a>
      <br />
      <span class="text-[#666666ff] block pt-3">{nextLine}</span>
    </p>
  </div>
</div>

<script lang="ts">
  // Props
  export let imgSrc: string; // required image source
  export let alt: string = "Image"; // alt text for accessibility
  export let width: number = 300; // box width
  export let height: number = 300; // box height
  export let rounded: string = "10px"; // border radius
  export let overlayBg: string = "#15b088"; // background color for round overlay
  export let overlaySize: number = 48; // circle size in px
  export let showOverlay: boolean = true; // allow disabling overlay
</script>

<div
  class="relative bg-white shadow-md mx-auto mb-10"
  style="width:{width}px; height:{height}px; border-radius:{rounded}; box-shadow:0px 8.5px 13.75px #171a1f38, 0px 0px 2px #171a1f14;"
>
  <img src={imgSrc} {alt} class="w-full h-full object-cover p-2" />

  {#if showOverlay}
    <div
      class="absolute flex items-center justify-center rounded-full shadow-sm"
      style="background:{overlayBg}; width:{overlaySize}px; height:{overlaySize}px; top:50%; left:50%; transform:translate(-50%, -50%); box-shadow:0px 0px 1px #171a1fd, 0px 0px 2px #171a1f14;"
    >
      <slot name="overlay">
        <!-- Default: a plus-like currency icon -->
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          fill="#FFFFFF"
          viewBox="0 0 256 256"
        >
          <path
            d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm40-68a28,28,0,0,1-28,28h-4v8a8,8,0,0,1-16,0v-8H104a8,8,0,0,1,0-16h36a12,12,0,0,0,0-24H116a28,28,0,0,1,0-56h4V72a8,8,0,0,1,16,0v8h16a8,8,0,0,1,0,16H116a12,12,0,0,0,0,24h24A28,28,0,0,1,168,148Z"
          />
        </svg>
      </slot>
    </div>
  {/if}
</div>

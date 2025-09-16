<script>
	import '../../app.css';
	export let asset = 'Bitcoin';
	export let percentage = 0;
	export let message = '';
	export let alignment = 'center'; // can be 'center', 'left', 'right'
	export let fontSize = '20px';
	export let lineHeight = '32px';
	export let fontWeight = '700';
</script>

<h2
	class="performanceTitle"
	style="
		text-align: {alignment};
		font-size: {fontSize};
		line-height: {lineHeight};
		font-weight: {fontWeight};
	"
>
	Your {asset} purchase is up {percentage}% {message}
</h2>

<style>
	.performanceTitle {
		margin: 0;
	}
</style>

<script lang="ts">
let { data } = $props()
</script>

<svelte:head>
  <title>my-project</title>
  <meta name="description" content="Describe your app in one sentence." />
</svelte:head>

<main>
  <h1>{data.greeting}</h1>
  <!-- Works without JavaScript: the Worker renders the answer. -->
  <form>
    <label for="name">Who should we greet?</label>
    <input id="name" name="name" autocomplete="given-name" />
    <button>Greet</button>
  </form>
</main>

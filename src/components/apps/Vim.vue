<script setup lang="ts">
import { ref } from 'vue';

const aaa = ref('caca');
</script>

<template>
	<div>{{ aaa }}</div>
</template>

<style scoped>
div {
	color: blue;
}
</style>

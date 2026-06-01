<script setup lang="ts">
import Home from '@/components/Home.vue';
import { useActiveAppsStore } from './stores/apps';
import AppWindow from './components/AppWindow.vue';

const activeApps = useActiveAppsStore();
console.log(activeApps.apps);
</script>

<template>
	<div class="windows">
		<AppWindow v-for="instance in activeApps.apps" :app="instance" />
	</div>
	<Home />
</template>

<style scoped></style>

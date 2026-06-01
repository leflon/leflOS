<script setup lang="ts">
import { ref } from 'vue';

const apps = ref([
	{
		id: 'test',
		name: 'test',
		icon: 'test',
		component: null,
	},
]);
</script>

<template></template>

<style scoped>
.apps-list {
	display: flex;
}

.app-container {
	display: flex;
	flex-direction: column;
	justify-content: center;
	cursor: default;
}
.app-icon {
	width: 64px;
	height: 64px;
}
.app-name {
	margin-top: 3px;
	text-align: center;
}

.app-container.focused {
	& .app-icon {
		background: #aaa4;
		border-radius: 4px;
	}

	& .app-name {
		color: white;
		background: #4488ff;
		border-radius: 4px;
	}
}
</style>

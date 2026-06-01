import type { AppInstance } from '@/types/AppInstance';
import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useActiveAppsStore = defineStore('apps', () => {
	// State
	const apps = ref<AppInstance[]>([
		{
			id: 1,
			appId: 'vim',
			title: 'CACA BOUDIN',
			parameters: [],
		},
		{
			id: 2,
			appId: 'vim',
			title: 'CACA BOUDIN 222',
			parameters: [],
		},
		{
			id: 3,
			appId: 'vim',
			title: 'CACA BOUDIN 333',
			parameters: [],
		},
	]);

	const zOrder = ref<number[]>([1, 2, 3]);

	// Getters
	function zIndex(id: number) {
		return zOrder.value.length - zOrder.value.indexOf(id);
	}

	// Actions
	function open(app: any) {
		apps.value.push(app);
	}

	function focusWindow(id: number) {
		const index = zOrder.value.indexOf(id);
		if (index >= 0) zOrder.value.splice(index, 1);
		zOrder.value.unshift(id);
	}

	return {
		// State
		apps,
		// Getters
		zIndex,
		// Actions
		open,
		focusWindow,
	};
});

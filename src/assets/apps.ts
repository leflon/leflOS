import Vim from '@/components/apps/Vim.vue';
import type { Application } from '@/types/Application';

export const apps: Application[] = [
	{
		id: 'vim',
		name: 'Vim',
		component: Vim,
	},
];

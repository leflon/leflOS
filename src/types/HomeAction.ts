import type { Component } from 'vue';

export type HomeAction = {
	id: string;
	name: string;
	icon: string;
	appId: string;
	parameters: string[];
};

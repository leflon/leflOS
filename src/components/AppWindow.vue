<script setup lang="ts">
import { apps } from '@/assets/apps';
import { useActiveAppsStore } from '@/stores/apps';
import type { AppInstance } from '@/types/AppInstance';
import { computed, onMounted, onUnmounted, reactive, ref, useTemplateRef } from 'vue';

const DEFAULT_WIDTH = 800;
const DEFAULT_HEIGHT = 300;

const props = defineProps<{ app: AppInstance }>();
const appComponent = computed(() => apps.find((a) => a.id === props.app.appId)?.component);
const activeApps = useActiveAppsStore();

const hitBox = useTemplateRef('hitbox');

const winRect = reactive({
	width: DEFAULT_WIDTH,
	height: DEFAULT_HEIGHT,
	x: window.innerWidth / 2 - DEFAULT_WIDTH / 2,
	y: window.innerHeight / 2 - DEFAULT_HEIGHT / 2,
	resizeDirections: [] as string[],
});

const windowStyle = computed(() => ({
	width: winRect.width + 'px',
	height: winRect.height + 'px',
	top: winRect.y + 'px',
	left: winRect.x + 'px',
	zIndex: activeApps.zIndex(props.app.id),
	cursor: cursorFromDirections(),
}));

const isMoving = ref(false);
const isResizing = ref(false);

function beginDrag() {
	isMoving.value = true;
}
function beginResize() {
	if (winRect.resizeDirections.length) isResizing.value = true;
	if (winRect.resizeDirections.includes('west') || winRect.resizeDirections.includes('north'))
		isMoving.value = true;
}

let animationFrame: number | null = null;
function dragActions(e: MouseEvent) {
	if (animationFrame) return;

	animationFrame = requestAnimationFrame(() => {
		// Move window drag
		if (isMoving.value) {
			if (!isResizing.value || winRect.resizeDirections.includes('west')) winRect.x += e.movementX;
			if (!isResizing.value || winRect.resizeDirections.includes('north')) winRect.y += e.movementY;
		}
		if (isResizing.value) {
			const directions = winRect.resizeDirections;
			if (directions.includes('north') || directions.includes('south'))
				winRect.height += e.movementY * (directions.includes('north') ? -1 : 1);

			if (directions.includes('east') || directions.includes('west'))
				winRect.width += e.movementX * (directions.includes('west') ? -1 : 1);
		}

		animationFrame = null;
	});
}

function endDragActions() {
	isMoving.value = false;
	isResizing.value = false;
}

const RESIZE_RANGE = 6;
function detectResizeDirections(x: number, y: number) {
	const directions: string[] = [];

	const w = hitBox.value?.offsetWidth;
	const h = hitBox.value?.offsetHeight;

	if (!w || !h) return [];

	// Ensure Vertical directions are first in the array for `cursorFromDirections` to work.

	if (h - y <= RESIZE_RANGE) directions.push('south');
	if (y <= RESIZE_RANGE) directions.push('north');

	if (w - x <= RESIZE_RANGE) directions.push('east');
	if (x <= RESIZE_RANGE) directions.push('west');

	return directions;
}

function cursorFromDirections() {
	if (winRect.resizeDirections.length === 0) return 'default';

	return winRect.resizeDirections.map((d) => d.charAt(0)).join('') + '-resize';
}

function hitBoxMouseMove(e: MouseEvent) {
	if (isMoving.value || isResizing.value) return;
	const x = e.offsetX;
	const y = e.offsetY;

	winRect.resizeDirections = detectResizeDirections(x, y);
}

onMounted(() => {
	window.addEventListener('mousemove', dragActions);
	window.addEventListener('mouseup', endDragActions);
});

onUnmounted(() => {
	window.removeEventListener('mousemove', dragActions);
	window.removeEventListener('mouseup', endDragActions);
});
</script>

<template>
	<div
		class="window-resize-hitbox"
		:style="windowStyle"
		@mousemove="hitBoxMouseMove"
		@mousedown="beginResize"
		ref="hitbox"
	>
		<div
			class="window"
			:class="{ dragging: isMoving }"
			@mousedown="activeApps.focusWindow(props.app.id)"
		>
			<div class="title-bar">
				<div class="title" @mousedown="beginDrag">{{ props.app.title }}</div>
				<div class="title-actions"></div>
			</div>
			<div class="app">
				<component :is="appComponent"></component>
			</div>
		</div>
	</div>
</template>

<style scoped>
.window-resize-hitbox {
	position: fixed;
	padding: 3px;
}
.window {
	box-sizing: border-box;
	border: 3px solid #ccc;
	display: flex;
	flex-direction: column;
	width: 100%;
	height: 100%;
}

.window.dragging :not(.title-bar .title) {
	pointer-events: none;
}

.title-bar {
	border-bottom: 2px solid #ccc;
	user-select: none;
	display: flex;
}

.title-bar .title {
	flex: 1;
	padding: 4px;
	background: #eee;
}
.app {
	flex: 1;
	background: orange;
}
</style>

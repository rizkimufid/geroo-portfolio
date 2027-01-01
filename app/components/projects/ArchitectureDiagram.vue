<script setup lang="ts">
import type { ArchitectureNode } from '~~/shared/types/portfolio'

const props = withDefaults(
  defineProps<{
    nodes: readonly ArchitectureNode[]
    activeNodeId?: string | null
    localInteractive?: boolean
  }>(),
  {
    activeNodeId: undefined,
    localInteractive: false,
  },
)

const emit = defineEmits<{
  select: [nodeId: string]
}>()

const internalNodeId = ref<string | null>(props.nodes[0]?.id ?? null)

watch(
  () => props.nodes,
  (nextNodes) => {
    if (!nextNodes.some(node => node.id === internalNodeId.value)) {
      internalNodeId.value = nextNodes[0]?.id ?? null
    }
  },
)

const resolvedActiveId = computed(() =>
  props.localInteractive || props.activeNodeId === undefined
    ? internalNodeId.value
    : props.activeNodeId,
)

const currentActiveNode = computed<ArchitectureNode | undefined>(
  () => props.nodes.find(node => node.id === resolvedActiveId.value) ?? props.nodes[0],
)

function handleSelectNode(nodeId: string) {
  internalNodeId.value = nodeId
  emit('select', nodeId)
}

const { tablistRef, handleTabKeydown } = useTablistNavigation(
  () => props.nodes,
  node => node.id,
  () => currentActiveNode.value?.id,
  handleSelectNode,
  'both',
)
</script>

<template>
  <div class="space-y-4">
    <div
      ref="tablistRef"
      class="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
      role="tablist"
      aria-label="Lapisan Arsitektur Sistem"
    >
      <button
        v-for="(node, idx) in props.nodes"
        :id="`arch-tab-${node.id}`"
        :key="node.id"
        type="button"
        role="tab"
        :aria-selected="currentActiveNode?.id === node.id"
        :aria-controls="`arch-panel-${node.id}`"
        :tabindex="currentActiveNode?.id === node.id ? 0 : -1"
        class="group flex cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-200"
        :class="
          currentActiveNode?.id === node.id
            ? 'border-accent bg-accent text-white shadow-[0_10px_24px_rgba(29,78,216,0.2)]'
            : 'border-line bg-surface hover:border-line-strong'
        "
        @click="handleSelectNode(node.id)"
        @keydown="handleTabKeydown($event, idx)"
      >
        <div class="flex items-center justify-between gap-2">
          <span
            class="text-xs font-semibold"
            :class="currentActiveNode?.id === node.id ? 'text-white/80' : 'text-ink-muted'"
          >
            {{ idx + 1 }}. {{ node.layer }}
          </span>
          <AppIcon
            :name="node.icon"
            :active="currentActiveNode?.id === node.id"
            :size="17"
            :class="currentActiveNode?.id === node.id ? 'text-white' : 'text-accent'"
          />
        </div>

        <div class="mt-3">
          <div
            class="text-sm font-bold leading-snug"
            :class="currentActiveNode?.id === node.id ? 'text-white' : 'text-ink'"
          >
            {{ node.title }}
          </div>
          <div
            class="mt-1 text-xs font-medium"
            :class="currentActiveNode?.id === node.id ? 'text-white/80' : 'text-ink-muted'"
          >
            {{ node.latencyOrSla }}
          </div>
        </div>
      </button>
    </div>

    <Transition
      name="arch-panel"
      mode="out-in"
    >
      <div
        v-if="currentActiveNode"
        :id="`arch-panel-${currentActiveNode.id}`"
        :key="currentActiveNode.id"
        role="tabpanel"
        :aria-labelledby="`arch-tab-${currentActiveNode.id}`"
        tabindex="0"
        class="rounded-2xl border border-line bg-surface p-6 sm:p-7"
      >
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2.5">
            <span class="inline-flex size-8 items-center justify-center rounded-full bg-accent-soft text-accent">
              <AppIcon
                :name="currentActiveNode.icon"
                :active="true"
                :size="16"
              />
            </span>
            <span class="font-heading text-lg font-bold text-ink">
              {{ currentActiveNode.layer }} — {{ currentActiveNode.title }}
            </span>
          </div>
          <span class="rounded-full bg-status-soft px-3 py-1 text-xs font-semibold text-status">
            {{ currentActiveNode.latencyOrSla }}
          </span>
        </div>

        <p class="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
          {{ currentActiveNode.detail }}
        </p>

        <div class="mt-5 flex flex-wrap gap-2">
          <span
            v-for="tech in currentActiveNode.tech"
            :key="tech"
            class="rounded-full bg-surface-sunken px-3 py-1 text-xs font-medium text-ink-secondary"
          >
            {{ tech }}
          </span>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.arch-panel-enter-active,
.arch-panel-leave-active {
  transition: opacity 160ms ease-out, transform 160ms ease-out;
}

.arch-panel-enter-from,
.arch-panel-leave-to {
  opacity: 0;
  transform: translateY(4px);
}

@media (prefers-reduced-motion: reduce) {
  .arch-panel-enter-active,
  .arch-panel-leave-active {
    transition: none;
  }

  .arch-panel-enter-from,
  .arch-panel-leave-to {
    transform: none;
  }
}
</style>

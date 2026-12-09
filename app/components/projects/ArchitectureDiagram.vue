<script setup lang="ts">
import type { ArchitectureNode } from '~~/shared/types/portfolio'

const props = defineProps<{
  nodes: readonly ArchitectureNode[]
  activeNodeId?: string | null
}>()

const emit = defineEmits<{
  select: [nodeId: string]
}>()

const currentActiveNode = computed<ArchitectureNode | undefined>(
  () => props.nodes.find(node => node.id === props.activeNodeId) ?? props.nodes[0],
)

const { tablistRef, handleTabKeydown } = useTablistNavigation(
  () => props.nodes,
  node => node.id,
  () => currentActiveNode.value?.id,
  nodeId => emit('select', nodeId),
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
        class="group flex cursor-pointer flex-col justify-between rounded-xl border p-3.5 text-left transition-colors duration-200"
        :class="
          currentActiveNode?.id === node.id
            ? 'border-accent bg-accent-soft/75 text-ink'
            : 'border-line bg-surface hover:border-line-strong hover:bg-surface-hover'
        "
        @click="emit('select', node.id)"
        @keydown="handleTabKeydown($event, idx)"
      >
        <div class="flex items-center justify-between gap-2">
          <span class="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
            0{{ idx + 1 }} · {{ node.layer }}
          </span>
          <AppIcon
            :name="node.icon"
            :active="currentActiveNode?.id === node.id"
            :size="17"
            :class="currentActiveNode?.id === node.id ? 'text-accent' : 'text-ink-faint group-hover:text-ink'"
          />
        </div>

        <div class="mt-3">
          <div class="text-sm font-semibold leading-snug text-ink">
            {{ node.title }}
          </div>
          <div class="mt-1 font-mono text-[11px] text-status tabular-nums">
            {{ node.latencyOrSla }}
          </div>
        </div>
      </button>
    </div>

    <div
      v-if="currentActiveNode"
      :id="`arch-panel-${currentActiveNode.id}`"
      role="tabpanel"
      :aria-labelledby="`arch-tab-${currentActiveNode.id}`"
      tabindex="0"
      class="rounded-xl border border-line bg-surface-sunken/85 p-4 sm:p-5"
    >
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <AppIcon
            :name="currentActiveNode.icon"
            :active="true"
            :size="18"
            class="text-accent"
          />
          <span class="text-sm font-semibold text-ink">
            {{ currentActiveNode.layer }} — {{ currentActiveNode.title }}
          </span>
        </div>
        <span class="rounded-full border border-line bg-surface px-2.5 py-0.5 font-mono text-[11px] font-medium text-status tabular-nums">
          {{ currentActiveNode.latencyOrSla }}
        </span>
      </div>

      <p class="mt-2.5 text-sm leading-relaxed text-ink-secondary">
        {{ currentActiveNode.detail }}
      </p>

      <div class="mt-3.5 flex flex-wrap items-center gap-1.5">
        <span
          v-for="techName in currentActiveNode.tech"
          :key="techName"
          class="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
        >
          {{ techName }}
        </span>
      </div>
    </div>
  </div>
</template>

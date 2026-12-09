export function useArchitectureDiagram() {
  const selectedArchNodeId = useState<string | null>('portfolio:selected-arch-node', () => null)

  function selectArchitectureNode(nodeId: string) {
    selectedArchNodeId.value = nodeId
  }

  return {
    selectedArchNodeId: readonly(selectedArchNodeId),
    selectArchitectureNode,
  }
}

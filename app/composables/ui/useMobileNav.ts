export function useMobileNav() {
  const isMobileMenuOpen = useState<boolean>('ui:mobile-nav-open', () => false)

  function openMobileMenu() {
    isMobileMenuOpen.value = true
  }

  function closeMobileMenu() {
    isMobileMenuOpen.value = false
  }

  function toggleMobileMenu() {
    isMobileMenuOpen.value = !isMobileMenuOpen.value
  }

  return {
    isMobileMenuOpen: readonly(isMobileMenuOpen),
    openMobileMenu,
    closeMobileMenu,
    toggleMobileMenu,
  }
}

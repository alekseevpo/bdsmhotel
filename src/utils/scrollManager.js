// Scroll Manager Utility
// Manages scroll state across the application to prevent scroll locking issues

class ScrollManager {
  constructor() {
    this.scrollLocks = new Set()
    this.isScrollLocked = false
  }

  // Lock scroll (add a lock)
  lockScroll(source) {
    this.scrollLocks.add(source)
    this.isScrollLocked = true
    document.body.style.overflow = 'hidden'
    console.log(`Scroll locked by: ${source}`)
  }

  // Unlock scroll (remove a lock)
  unlockScroll(source) {
    this.scrollLocks.delete(source)

    // Only restore scroll if no other locks exist
    if (this.scrollLocks.size === 0) {
      this.isScrollLocked = false
      document.body.style.overflow = ''
      console.log(`Scroll unlocked by: ${source}, all locks removed`)
    } else {
      console.log(`Scroll lock removed by: ${source}, ${this.scrollLocks.size} locks remaining`)
    }
  }

  // Force restore scroll (emergency function)
  forceRestoreScroll() {
    this.scrollLocks.clear()
    this.isScrollLocked = false
    document.body.style.overflow = ''
    console.log('Scroll force restored, all locks cleared')
  }

  // Get current scroll state
  getScrollState() {
    return {
      isLocked: this.isScrollLocked,
      lockCount: this.scrollLocks.size,
      locks: Array.from(this.scrollLocks),
    }
  }

  // Check if scroll is locked by specific source
  isLockedBy(source) {
    return this.scrollLocks.has(source)
  }
}

// Create singleton instance
const scrollManager = new ScrollManager()

// Export functions for easy use
export const lockScroll = source => scrollManager.lockScroll(source)
export const unlockScroll = source => scrollManager.unlockScroll(source)
export const forceRestoreScroll = () => scrollManager.forceRestoreScroll()
export const getScrollState = () => scrollManager.getScrollState()
export const isScrollLocked = () => scrollManager.isScrollLocked

// Export the manager instance for advanced usage
export default scrollManager

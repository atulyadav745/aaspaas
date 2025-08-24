import { useState, useEffect, CSSProperties } from 'react'

export function useAnimatedMount(
  isMounted: boolean,
  delayTime: number,
  mountedStyle: CSSProperties,
  unmountedStyle: CSSProperties
) {
  const [style, setStyle] = useState(isMounted ? mountedStyle : unmountedStyle)
  const [showComponent, setShowComponent] = useState(isMounted)

  useEffect(() => {
    let timeoutId: NodeJS.Timeout
    if (isMounted) {
      setShowComponent(true)
      timeoutId = setTimeout(() => setStyle(mountedStyle), 10)
    } else {
      timeoutId = setTimeout(() => setShowComponent(false), delayTime)
      setStyle(unmountedStyle)
    }
    return () => clearTimeout(timeoutId)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMounted, delayTime])
  return { showComponent, style }
}

import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    const container = document.getElementById('app-scroll')
    if (container) container.scrollTop = 0
  }, [pathname])

  return null
}

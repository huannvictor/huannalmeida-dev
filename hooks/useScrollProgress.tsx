import {useEffect, useState} from 'react'

const useScrollProgress = () => {
  const [completion, setCompletion] = useState<number>(0)

  useEffect(() => {
    const updateScrollCompletion = () => {
      const currentProgress = window.scrollY
      const scrollHeight = document.body.scrollHeight - window.innerHeight

      if (scrollHeight > 0) {
        setCompletion(Number((currentProgress / scrollHeight).toFixed(2)) * 100)
      }
    }

    updateScrollCompletion()
    window.addEventListener('scroll', updateScrollCompletion)
    window.addEventListener('resize', updateScrollCompletion)

    return () => {
      window.removeEventListener('scroll', updateScrollCompletion)
      window.removeEventListener('resize', updateScrollCompletion)
    }
  }, [])

  return completion
}

export default useScrollProgress

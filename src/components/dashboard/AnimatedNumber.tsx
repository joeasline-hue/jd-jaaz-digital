import { useEffect } from 'react'
import {
  useMotionValue,
  useTransform,
  animate,
  motion,
} from 'framer-motion'

interface AnimatedNumberProps {
  value: number
}

const AnimatedNumber = ({ value }: AnimatedNumberProps) => {
  const motionValue = useMotionValue(0)

  const rounded = useTransform(motionValue, (latest) =>
    Math.round(latest).toLocaleString('en-IN')
  )

  useEffect(() => {
    const controls = animate(motionValue, value, {
      duration: 1.5,
      ease: 'easeOut',
    })

    return () => controls.stop()
  }, [motionValue, value])

  return <motion.span>{rounded}</motion.span>
}

export default AnimatedNumber
"use client"

import animation from "react-useanimations/lib/twitterX"

import { UseAnimation, type UseAnimationProps } from "@/components/use-animation"

// "Twitter X" from https://useanimations.com (MIT): https://useanimations.com/icons/twitter-x
export function AnimatedTwitterX(
  props: Omit<UseAnimationProps, "animationData">
) {
  return (
    <UseAnimation
      animationData={animation.animationData}
      interaction="hover-replay"
      {...props}
    />
  )
}

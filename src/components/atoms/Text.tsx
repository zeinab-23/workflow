import * as React from "react"

interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  size?: 'lg' | 'base' | 'sm'
  align?: 'left' | 'center' | 'right'
  muted?: boolean
}

export function Text({
  size = 'base',
  align = 'left',
  muted = false,
  className = '',
  children,
  ...props
}: TextProps) {
  
  const sizes = {
    lg: "text-base md:text-lg",
    base: "text-sm md:text-base",
    sm: "text-xs md:text-sm"
  }
  
  const aligns = {
    left: "text-start",
    center: "text-center",
    right: "text-end"
  }

  const colors = muted ? "text-gray-500 dark:text-gray-400" : "text-gray-700 dark:text-gray-300"
  const classes = `${sizes[size]} ${aligns[align]} ${colors} ${className}`

  return (
    <p className={classes} {...props}>
      {children}
    </p>
  )
}

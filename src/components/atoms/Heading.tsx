import * as React from "react"

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  size?: 'xl' | 'lg' | 'md' | 'sm'
  align?: 'left' | 'center' | 'right'
}

export function Heading({
  as: Component = 'h2',
  size = 'lg',
  align = 'left',
  className = '',
  children,
  ...props
}: HeadingProps) {
  
  const sizes = {
    xl: "text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight",
    lg: "text-2xl md:text-3xl font-bold tracking-tight",
    md: "text-xl md:text-2xl font-semibold",
    sm: "text-lg md:text-xl font-semibold"
  }
  
  const aligns = {
    left: "text-start",
    center: "text-center",
    right: "text-end"
  }

  const classes = `${sizes[size]} ${aligns[align]} text-gray-900 dark:text-gray-50 ${className}`

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  )
}

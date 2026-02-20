import * as React from "react"
import { cn } from "@/lib/utils"

export interface SimpleScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'vertical' | 'horizontal' | 'both'
}

const SimpleScrollArea = React.forwardRef<HTMLDivElement, SimpleScrollAreaProps>(
  ({ className, children, orientation = 'vertical', ...props }, ref) => {
    const scrollClass = {
      vertical: 'overflow-y-auto',
      horizontal: 'overflow-x-auto',
      both: 'overflow-auto',
    }[orientation]

    return (
      <div
        ref={ref}
        className={cn(scrollClass, className)}
        {...props}
      >
        {children}
      </div>
    )
  }
)
SimpleScrollArea.displayName = "SimpleScrollArea"

export { SimpleScrollArea }

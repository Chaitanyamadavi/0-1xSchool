import { cva, type VariantProps } from 'class-variance-authority'
import { twMerge } from 'tailwind-merge'
import type { ComponentProps } from 'react'

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors disabled:opacity-50 text-sm whitespace-nowrap [&_svg]:size-4',
  {
    variants: {
      variant: {
        default: 'bg-[#b69aff] text-[#180f27] hover:bg-[#c8b4ff]',
        outline: 'border border-line bg-panel hover:bg-hover',
        ghost: 'text-muted hover:text-foreground hover:bg-hover',
      },
      size: { default: 'h-11 px-5', sm: 'h-9 px-3', icon: 'size-9' },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
)
export function Button({
  variant,
  size,
  className,
  ...props
}: ComponentProps<'button'> & VariantProps<typeof buttonVariants>) {
  return <button className={twMerge(buttonVariants({ variant, size }), className)} {...props} />
}

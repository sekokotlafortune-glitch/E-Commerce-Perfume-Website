import { cn } from '../../utils/cn'

const Input = ({ className, label, error, ...props }) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-primary mb-1">
          {label}
        </label>
      )}
      <input
        className={cn(
          'w-full px-4 py-2 bg-white border border-zinc-200 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all duration-200',
          error && 'border-red-500 focus:ring-red-500',
          className
        )}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  )
}

export default Input

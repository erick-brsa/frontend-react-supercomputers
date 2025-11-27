interface AlertBannerProps {
  message: string
  type: 'success' | 'error'
}

function AlertBanner({ message, type }: AlertBannerProps) {
  const isSuccess = type === 'success'
  const baseClasses =
    'rounded-3xl px-4 py-3 text-sm font-semibold transition-colors duration-200'

  return (
    <p className={`${baseClasses} ${isSuccess ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'}`}>
      {message}
    </p>
  )
}

export default AlertBanner


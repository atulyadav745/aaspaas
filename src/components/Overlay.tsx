import LoadingLogo from '@/components/LoadingLogo'

export default function Overlay() {
  return (
    <div className="fixed inset-0 z-10 flex h-full items-center justify-center rounded-lg bg-black bg-opacity-50">
      <LoadingLogo />
    </div>
  )
}

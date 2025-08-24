import { Button } from '@/components/ui/Button'

const FormSkeleton = () => {
  return (
    <div className="container flex items-center h-full max-w-3xl mx-auto">
      <div className="relative bg-white w-full h-fit p-4 rounded-lg space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-semibold">Update User Profile</h1>
        </div>
        <hr className="bg-red-500 h-px" />
        {/* Phone Number */}
        <div className="grid grid-cols-5 gap-2 animate-pulse">
          <div className="h-7 sm:h-10 bg-gray-300 rounded-xl mb-3 sm:col-span-1 col-span-2" />
          <div className="h-7 sm:h-10 bg-gray-300 rounded-xl mb-3 sm:col-span-4 col-span-3"></div>
        </div>
        {/* Hoatel */}
        <div className="grid grid-cols-5 gap-2 animate-pulse">
          <div className="h-7 sm:h-10 bg-gray-300 rounded-xl mb-3 sm:col-span-1 col-span-2" />
          <div className="h-7 sm:h-10 bg-gray-300 rounded-xl mb-3 sm:col-span-4 col-span-3"></div>
        </div>
        {/* Room Number */}
        <div className="grid grid-cols-5 gap-2 animate-pulse">
          <div className="h-7 sm:h-10 bg-gray-300 rounded-xl mb-3 sm:col-span-1 col-span-2" />
          <div className="h-7 sm:h-10 bg-gray-300 rounded-xl mb-3 sm:col-span-4 col-span-3"></div>
        </div>
        {/* Gender */}
        <div className="grid grid-cols-5 gap-2 animate-pulse">
          <div className="h-7 sm:h-10 bg-gray-300 rounded-xl mb-3 sm:col-span-1 col-span-2" />
          <div className="h-7 sm:h-10 bg-gray-300 rounded-xl mb-3 sm:col-span-4 col-span-3"></div>
        </div>
        {/* Branch */}
        <div className="grid grid-cols-5 gap-2 animate-pulse">
          <div className="h-7 sm:h-10 bg-gray-300 rounded-xl mb-3 sm:col-span-1 col-span-2" />
          <div className="h-7 sm:h-10 bg-gray-300 rounded-xl mb-3 sm:col-span-4 col-span-3"></div>
        </div>
        {/* Year */}
        <div className="grid grid-cols-5 gap-2 animate-pulse">
          <div className="h-7 sm:h-10 bg-gray-300 rounded-xl mb-3 sm:col-span-1 col-span-2" />
          <div className="h-7 sm:h-10 bg-gray-300 rounded-xl mb-3 sm:col-span-4 col-span-3"></div>
        </div>
        <div className="flex justify-end gap-4 animate-pulse">
          <Button variant="outline" className="px-10"></Button>
          <Button variant="outline" className="px-10"></Button>
        </div>
      </div>
    </div>
  )
}

export default FormSkeleton

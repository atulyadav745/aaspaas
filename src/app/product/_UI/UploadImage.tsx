import { useEffect, useMemo, useRef, useState } from 'react'
import useFileUploader from '@/hooks/useFileUploader'
import { FieldErrors, UseFormRegister, UseFormSetValue } from 'react-hook-form'
import { newProductFormData } from '@/lib/validators/newProduct'
import Image from 'next/image'
import { MdDeleteForever } from 'react-icons/md'
import Spinner from '@/components/Spinner'
import { TImage } from '@/lib/types/products'

interface uploadProps {
  errors: FieldErrors<newProductFormData>
  register: UseFormRegister<newProductFormData>
  setValue: UseFormSetValue<newProductFormData>
  // eslint-disable-next-line no-unused-vars
  clearErrors: (name?: string | string[]) => void
  existingImage: TImage[] | []
}

const UploadImage = ({
  errors,
  register,
  setValue,
  clearErrors,
  existingImage,
}: uploadProps) => {
  const [loading, setLoading] = useState(false) // New state for loading
  const [uploadedImages, setUploadedImages] = useState<
    { url: string; public_id: string }[]
  >([]) // State for storing uploaded image URLs

  useEffect(() => {
    setValue('images', uploadedImages)
  }, [setValue, uploadedImages])

  // Memoize the existingImage prop
  const memoizedExistingImage = useMemo(() => existingImage, [existingImage])

  useEffect(() => {
    if (memoizedExistingImage.length > 0) {
      setUploadedImages(
        memoizedExistingImage.map((img) => ({
          url: img.url,
          public_id: img.public_id,
        }))
      )
    }
  }, [memoizedExistingImage])

  const fileInputRef = useRef<HTMLInputElement>(null)

  const [handleFileChange, removeFile] = useFileUploader({
    clearErrors,
    fileInputRef,
    setLoading,
    setUploadedImages,
    existingImagesCount: uploadedImages.length,
  })

  return (
    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
      {loading && (
        <div
          id="image-preview"
          className="flex justify-center bg-gray-100 border-dashed border-2 border-gray-400 rounded-lg items-center text-center cursor-pointer"
        >
          <Spinner />
        </div>
      )}
      {/* Image Preview */}
      {uploadedImages.map((file) => (
        <div
          key={file.public_id}
          id="image-preview"
          className="flex justify-center bg-gray-100 border-dashed border-2 border-gray-400 rounded-lg items-center relative text-center cursor-pointer"
        >
          <Image
            className="object-cover inline-block m-5"
            alt={file.public_id}
            key={file.public_id}
            src={file.url}
            width={150}
            height={0}
          />
          {uploadedImages.length > 2 && (
            <MdDeleteForever
              onClick={() => removeFile(file.public_id)}
              className="hover:scale-110 absolute top-2 right-2"
              style={{
                fontSize: '1.5rem',
                color: '#df2c0e',
                cursor: 'pointer',
                transition: 'transform 0.3s ease-in-out',
              }}
            />
          )}
        </div>
      ))}
      {/* Upload Button */}
      {uploadedImages.length < 5 && !loading && (
        <div
          id="image-preview"
          className={` bg-gray-100 border-dashed border-2 border-gray-400 rounded-lg items-center text-center cursor-pointer ${
            errors?.images && 'border-red-500'
          }`}
        >
          <input
            {...register('images')}
            id="upload"
            type="file"
            className="hidden"
            accept=".jpg, .jpeg, .png, .webp"
            ref={fileInputRef}
            onChange={handleFileChange}
            multiple
          />
          <label htmlFor="upload" className="cursor-pointer my-5">
            <div className="my-5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="w-8 h-8 text-gray-700 mx-auto mb-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
                />
              </svg>
              <h5 className="mb-2 text-xl font-bold tracking-tight text-gray-700">
                Upload picture
              </h5>
              <p className="font-normal text-sm text-gray-400 md:px-6">
                and should be in{' '}
                <b className="text-gray-600">JPG, PNG, or WebP</b> format.
              </p>
              <span className="text-sm text-gray-500">
                Add 2 or more Image <br /> to delete Others
              </span>
            </div>
          </label>
        </div>
      )}
    </div>
  )
}

export default UploadImage

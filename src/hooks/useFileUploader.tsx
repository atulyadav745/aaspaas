import { ChangeEvent } from 'react'
import { toast } from 'sonner'
import { UploadImage, DeleteImage } from '@/utilities/handelImage'

interface useFileUploaderProps {
  // eslint-disable-next-line no-unused-vars
  clearErrors: (name?: string | string[]) => void
  fileInputRef: React.RefObject<HTMLInputElement>
  existingImagesCount: number
  // eslint-disable-next-line no-unused-vars
  setLoading: (loading: boolean) => void
  setUploadedImages: React.Dispatch<
    React.SetStateAction<{ url: string; public_id: string }[]>
  >
}
const MAX_IMAGES = 5
const ALLOWED_FILE_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
]

const now = new Date()
const datePart = `${now.getDate().toString().padStart(2, '0')}_${(
  now.getMonth() + 1
)
  .toString()
  .padStart(2, '0')}_${now.getFullYear()}`

const useFileUploader = ({
  clearErrors,
  fileInputRef,
  setLoading,
  setUploadedImages,
  existingImagesCount,
}: useFileUploaderProps): [
  // eslint-disable-next-line no-unused-vars
  (event: ChangeEvent<HTMLInputElement>) => void,
  // eslint-disable-next-line no-unused-vars
  (publicId: string) => void
] => {
  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    setLoading(true)
    if (!event.target.files) {
      toast.info('No file selected', {
        description: 'No file selected. Please select a file and try again',
      })
      return false
    }
    let selectedFiles = Array.from(event.target.files)

    if (selectedFiles.length + existingImagesCount > 5) {
      toast.warning('More files than allowed', {
        description:
          'You can upload up to 5 files, rest of files will be ignored',
      })
      selectedFiles = selectedFiles.slice(0, 5 - existingImagesCount)
      // Update the file input ref
      if (fileInputRef.current) {
        const dataTransfer = new DataTransfer()
        selectedFiles.forEach((file) => dataTransfer.items.add(file))
        fileInputRef.current.files = dataTransfer.files
      }
    }

    let filteredFiles = []
    for (const file of selectedFiles) {
      if (filteredFiles.length >= MAX_IMAGES - existingImagesCount) break
      if (!ALLOWED_FILE_TYPES.includes(file.type)) {
        toast.warning('Invalid file type', {
          description: `File type ${file.type} is not allowed. Please upload only .jpg, .jpeg, .png and .webp files. Your file will not be saved`,
        })
        continue
      }
      filteredFiles.push(file)
    }
    if (filteredFiles.length > 0) {
      try {
        const uploadedImages = await UploadImage(filteredFiles, datePart)
        setUploadedImages((prevImages) => [...prevImages, ...uploadedImages])
      } catch (error) {
        toast.error('Something went wrong', {
          description: `Failed to upload your images. Please try again.`,
        })
      }
    }

    // Clear the file input value to reset the selection
    event.target.value = ''
    setLoading(false)
    clearErrors('images')
  }
  const removeFile = async (publicId: string) => {
    setLoading(true)
    try {
      await DeleteImage(publicId)
      setUploadedImages((prevImages) =>
        prevImages.filter((image) => image.public_id !== publicId)
      )
    } catch (error) {
      toast.error('Something went wrong', {
        description: `Failed to delete the image. Please try again.`,
      })
    }
    setLoading(false)
  }

  return [handleFileChange, removeFile]
}

export default useFileUploader

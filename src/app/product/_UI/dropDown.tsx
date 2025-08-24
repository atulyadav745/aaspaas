import { IoIosArrowRoundBack } from 'react-icons/io'
import { Button } from '@/components/ui/Button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/DropdownMenu'
import { useEffect, useRef, useState } from 'react'
import { FieldErrors, UseFormRegister, UseFormSetValue } from 'react-hook-form'
import { newProductFormData } from '@/lib/validators/newProduct'
import menuItems from '@/mock/menuItems'
import { menuItem, Subcategory, SubSubcategory } from '@/lib/types/menuItems'

interface DropdownProps {
  errors: FieldErrors<newProductFormData>
  register: UseFormRegister<newProductFormData>
  setValue: UseFormSetValue<newProductFormData>
  // eslint-disable-next-line no-unused-vars
  clearErrors: (name?: string | string[]) => void
  preSelect?: string[]
}

export function Dropdown({
  errors,
  register,
  setValue,
  clearErrors,
  preSelect,
}: DropdownProps) {
  const [selected, setSelected] = useState<string>('')
  const selectedRef = useRef<string>('')
  const [open, setOpen] = useState(false)

  const [currentMenu, setCurrentMenu] = useState<
    menuItem[] | Subcategory[] | SubSubcategory[]
  >(menuItems)

  const [menuStack, setMenuStack] = useState<
    (menuItem[] | Subcategory[] | SubSubcategory[])[]
  >([])

  useEffect(() => {
    if (preSelect) {
      const newSelected = `${preSelect[0]} → ${preSelect[1]} → ${preSelect[2]}`
      if (newSelected !== selectedRef.current) {
        setSelected(newSelected)
        selectedRef.current = newSelected
        setValue('category', preSelect[0])
        setValue('subCategory', preSelect[1])
        setValue('subSubCategory', preSelect[2])
        clearErrors('category')
      }
    }
  }, [clearErrors, preSelect, setValue])

  // Function to handle back navigation
  const handleBack = () => {
    if (menuStack.length > 0) {
      const poppedMenu = menuStack.pop()
      if (poppedMenu !== undefined) {
        setCurrentMenu(poppedMenu)
      }
    }
  }

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className={`${
            Object.prototype.hasOwnProperty.call(errors, 'category') &&
            '!text-red-500'
          } `}
          {...register('category')}
        >
          {selected ? selected : 'Select the Category'}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className=" bg-white overflow-auto max-h-64 cursor-pointer transition-opacity duration-500 ease-in-out">
        {menuStack.length > 0 && (
          <div
            onClick={handleBack}
            className="flex items-center text-md font-semibold"
          >
            <IoIosArrowRoundBack
              style={{ fontSize: '1.5rem', fontWeight: '600' }}
            />
            Back
          </div> // Back button
        )}
        {currentMenu.map((item) => (
          <DropdownMenuSub key={item.id}>
            <DropdownMenuSubTrigger
              className="cursor-pointer"
              onClick={() => {
                if ('subcategories' in item) {
                  setMenuStack([...menuStack, currentMenu])
                  setCurrentMenu(item.subcategories)
                } else if ('subsubcategories' in item) {
                  setMenuStack([...menuStack, currentMenu])
                  setCurrentMenu(item.subsubcategories)
                } else if ('hierarchy' in item) {
                  setSelected(
                    `${item.hierarchy[0]} → ${item.hierarchy[1]} → ${item.hierarchy[2]}`
                  )
                  setValue('category', item.hierarchy[0])
                  setValue('subCategory', item.hierarchy[1])
                  setValue('subSubCategory', item.hierarchy[2])
                  clearErrors('category')
                  setOpen(false)
                }
              }}
            >
              <span>{item.name}</span>
            </DropdownMenuSubTrigger>
          </DropdownMenuSub>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

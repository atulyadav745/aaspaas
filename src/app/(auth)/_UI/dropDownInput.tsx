import { Button } from '@/components/ui/Button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/DropdownMenu'
import { FiUserPlus } from 'react-icons/fi'
import { FieldErrors, UseFormRegister, UseFormSetValue } from 'react-hook-form'
import { SignupFormData } from '@/lib/validators/signup'
import { useEffect, useRef, useState } from 'react'
import { genders } from '@/mock/gender'
import { hostels } from '@/mock/hostel'
import { branches } from '@/mock/branch'
import { years } from '@/mock/year'

interface DropdownProps {
  errors: FieldErrors<SignupFormData>
  register: UseFormRegister<SignupFormData>
  setValue: UseFormSetValue<SignupFormData>
  preSelect?: string
}

interface HostelInputProps extends DropdownProps {
  // eslint-disable-next-line no-unused-vars
  clearErrors: (name?: 'hostel') => void
}

export function HostelInput({
  errors,
  register,
  setValue,
  clearErrors,
  preSelect,
}: HostelInputProps) {
  const [hostel, setHostel] = useState<string>('')
  const selectedRef = useRef<string>('')
  useEffect(() => {
    if (preSelect) {
      const newSelected = preSelect
      if (newSelected !== selectedRef.current) {
        setHostel(newSelected)
        selectedRef.current = newSelected
        setValue('hostel', preSelect)
        clearErrors('hostel')
      }
    }
  }, [clearErrors, preSelect, setValue])
  return (
    <div>
      <label htmlFor="Hostel" className="pr-3 text-lg font-medium">
        Hostel:
      </label>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className={`${
              Object.prototype.hasOwnProperty.call(errors, 'hostel') &&
              '!text-red-500'
            } `}
            {...register('hostel')}
          >
            {hostel ? hostel : 'Select your Hostel'}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="max-h-64 overflow-auto bg-white">
          <DropdownMenuGroup>
            {hostels.map((hostel) => (
              <DropdownMenuItem
                key={hostel.id}
                onClick={() => {
                  setHostel(hostel.name)
                  setValue('hostel', hostel.value)
                  clearErrors('hostel')
                }}
              >
                <FiUserPlus className="mr-2 h-4 w-4" />
                <span>{hostel.name}</span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      {errors?.hostel && (
        <p className="text-md px-1 py-2 text-red-600">
          {errors.hostel.message}
        </p>
      )}
    </div>
  )
}

interface GenderInputProps extends DropdownProps {
  // eslint-disable-next-line no-unused-vars
  clearErrors: (name?: 'gender') => void
}

export function GenderInput({
  errors,
  register,
  setValue,
  clearErrors,
  preSelect,
}: GenderInputProps) {
  const [gender, setGender] = useState<string>('')
  const selectedRef = useRef<string>('')
  useEffect(() => {
    if (preSelect) {
      const newSelected = preSelect
      if (newSelected !== selectedRef.current) {
        setGender(newSelected)
        selectedRef.current = newSelected
        setValue('gender', preSelect)
        clearErrors('gender')
      }
    }
  }, [clearErrors, preSelect, setValue])
  return (
    <div>
      <label htmlFor="Hostel" className="pr-3 text-lg font-medium">
        Gender:
      </label>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className={`${
              Object.prototype.hasOwnProperty.call(errors, 'gender') &&
              '!text-red-500'
            } `}
            {...register('gender')}
          >
            {gender ? gender : 'Select your Gender'}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="max-h-64 overflow-auto bg-white">
          <DropdownMenuGroup>
            {genders.map((gen) => (
              <DropdownMenuItem
                key={gen.id}
                onClick={() => {
                  setGender(gen.name)
                  setValue('gender', gen.value)
                  clearErrors('gender')
                }}
              >
                <FiUserPlus className="mr-2 h-4 w-4" />
                <span>{gen.name}</span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      {errors?.gender && (
        <p className="text-md px-1 py-2 text-red-600">
          {errors.gender.message}
        </p>
      )}
    </div>
  )
}

interface BranchInputProps extends DropdownProps {
  // eslint-disable-next-line no-unused-vars
  clearErrors: (name?: 'branch') => void
}

export function BranchInput({
  errors,
  register,
  setValue,
  clearErrors,
  preSelect,
}: BranchInputProps) {
  const [branch, setBranch] = useState<string>('')
  const selectedRef = useRef<string>('')
  useEffect(() => {
    if (preSelect) {
      const newSelected = preSelect
      if (newSelected !== selectedRef.current) {
        setBranch(newSelected)
        selectedRef.current = newSelected
        setValue('branch', preSelect)
        clearErrors('branch')
      }
    }
  }, [clearErrors, preSelect, setValue])
  return (
    <div>
      <label htmlFor="Hostel" className="pr-3 text-lg font-medium">
        Branch:
      </label>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className={`${
              Object.prototype.hasOwnProperty.call(errors, 'branch') &&
              '!text-red-500'
            } `}
            {...register('branch')}
          >
            {branch ? branch : 'Select your Branch'}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="max-h-64 overflow-auto bg-white">
          <DropdownMenuGroup>
            {branches.map((b) => (
              <DropdownMenuItem
                key={b.id}
                onClick={() => {
                  setBranch(b.name)
                  setValue('branch', b.value)
                  clearErrors('branch')
                }}
              >
                <FiUserPlus className="mr-2 h-4 w-4" />
                <span>{b.name}</span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      {errors?.branch && (
        <p className="text-md px-1 py-2 text-red-600">
          {errors.branch.message}
        </p>
      )}
    </div>
  )
}

interface YearInputProps extends DropdownProps {
  // eslint-disable-next-line no-unused-vars
  clearErrors: (name?: 'year') => void
}

export function YearInput({
  errors,
  register,
  setValue,
  clearErrors,
  preSelect,
}: YearInputProps) {
  const [year, setYear] = useState<string>('')
  const selectedRef = useRef<string>('')
  useEffect(() => {
    if (preSelect) {
      const newSelected = preSelect
      if (newSelected !== selectedRef.current) {
        setYear(newSelected)
        selectedRef.current = newSelected
        setValue('year', preSelect)
        clearErrors('year')
      }
    }
  }, [clearErrors, preSelect, setValue])
  return (
    <div>
      <label htmlFor="Hostel" className="pr-3 text-lg font-medium">
        Year:
      </label>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className={`${
              Object.prototype.hasOwnProperty.call(errors, 'year') &&
              '!text-red-500'
            } `}
            {...register('year')}
          >
            {year ? year : 'Select your Year'}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="max-h-64 overflow-auto bg-white">
          <DropdownMenuGroup>
            {years.map((y) => (
              <DropdownMenuItem
                key={y.id}
                onClick={() => {
                  setYear(y.name)
                  setValue('year', y.value)
                  clearErrors('year')
                }}
              >
                <FiUserPlus className="mr-2 h-4 w-4" />
                <span>{y.name}</span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      {errors?.year && (
        <p className="text-md px-1 py-2 text-red-600">{errors.year.message}</p>
      )}
    </div>
  )
}

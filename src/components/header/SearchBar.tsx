'use client'

import { useRouter } from 'next13-progressbar'
import { useState } from 'react'
import { GoSearch } from 'react-icons/go'

const SearchBar = () => {
  const router = useRouter()
  const [input, setInput] = useState<string>('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input) {
      router.push(`/product/search/${input}`)
    }
    setInput('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-[50rem] flex-grow items-center rounded-full bg-slate-600/10 px-4 dark:bg-slate-800 md:ml-4 md:w-[90%]"
    >
      <GoSearch
        style={{
          color: 'rgb(167 27 74)',
          stroke: 'rgb(167 27 74)',
          strokeWidth: '1',
        }}
      />
      <input
        className="w-full bg-transparent px-4 py-2 outline-none md:py-3"
        type="search"
        placeholder="Search"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
    </form>
  )
}

export default SearchBar

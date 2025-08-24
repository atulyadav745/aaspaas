import { useState, useEffect, useRef } from 'react'

// Updates the height of a <textarea> when the value changes.
const useAutosizeTextArea = (register: any, watch: any) => {
  const [value, setValue] = useState<string>('')
  const textAreaRef = useRef<HTMLTextAreaElement>(null)
  useEffect(() => {
    if (textAreaRef.current) {
      // We need to reset the height momentarily to get the correct scrollHeight for the textarea
      textAreaRef.current.style.height = '0px'
      const scrollHeight = textAreaRef.current.scrollHeight + 5

      // We then set the height directly, outside of the render loop
      // Trying to set this with state or a ref will product an incorrect value.
      textAreaRef.current.style.height = scrollHeight + 'px'
    }
  }, [textAreaRef, value])

  const handleChange = (evt: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = evt.target?.value
    setValue(val)
    register(evt.target.name)(val)
    watch(evt.target.name)(val)
  }

  return { value, handleChange, textAreaRef }
}

export default useAutosizeTextArea

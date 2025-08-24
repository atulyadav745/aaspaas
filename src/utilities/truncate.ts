export const truncateString = (str: string, numChars: number) => {
  return str.length > numChars ? `${str.substring(0, numChars)}...` : str
}

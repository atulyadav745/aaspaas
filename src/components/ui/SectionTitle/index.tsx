import React from 'react'

interface Props {
  title: string
}
const SectionTitle: React.FC<Props> = ({ title }) => {
  return <h2 className="mx-auto my-4 text-3xl md:my-6">{title}</h2>
}

export default SectionTitle

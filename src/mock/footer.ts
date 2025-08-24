// import { AiFillInstagram, AiFillLinkedin } from 'react-icons/ai'
import { AiFillLinkedin } from 'react-icons/ai'

export const footerContent = [
  {
    title: 'More Details',
    subtitles: [
      {
        text: 'About Us',
        href: '/about',
        redirect: false,
      },
      {
        text: 'Contact Us',
        href: 'mailto:aaspaasiitbhu@gmail.com',
        redirect: true,
      },
      {
        text: 'Feedback',
        href: 'https://forms.gle/A654p9kutNBaQgYi7',
        redirect: true,
      },
    ],
  },
  {
    title: 'Customer Help',
    subtitles: [
      {
        text: 'Common Questions',
        href: '/',
        redirect: false,
      },
      {
        text: 'User Flow',
        href: '/',
        redirect: false,
      },
      {
        text: 'Privacy',
        href: '/',
        redirect: false,
      },
    ],
  },
]

export const socialMedia = [
  // {
  //   name: 'instagram',
  //   icon: AiFillInstagram,
  //   href: '/',
  // },
  {
    name: 'linkedin',
    icon: AiFillLinkedin,
    href: 'https://www.linkedin.com/company/aaspaasiitbhu/',
    // href: 'https://www.linkedin.com/company/science-and-technology-council-iit-bhu-varanasi/',
  },
]

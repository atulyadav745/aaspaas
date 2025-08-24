import FooterColumns from './footerContent/FooterColumns'
import SocialPart from './footerContent/SocialPart'
import { BsFillSuitHeartFill } from 'react-icons/bs'

const Footer = () => {
  return (
    <footer className="mt-12">
      <div className="border-t-[1px] border-slate-500/30">
        <div className="mx-auto flex w-full flex-col justify-center py-4 pb-0 md:justify-between md:px-4 lg:flex-row">
          <FooterColumns />
          <SocialPart />
        </div>
      </div>
      <div className="border-t-[1px] border-slate-500/30 pb-1 pt-2 text-center text-xs md:text-sm">
        <div>
          © 2023 AasPaas. All rights reserved - Designed and Developed with
          <BsFillSuitHeartFill
            style={{
              color: '#ee384e',
              margin: '0 0.3rem 0 0.3rem',
              fontSize: '1rem',
              display: 'inline',
            }}
          />
          by{' '}
          <a
            href="https://github.com/SaiRev0"
            target="_blank"
            className="underline"
          >
            SaiRev
          </a>
          {' ('}
          <a
            href="https://www.linkedin.com/in/sairev"
            target="_blank"
            className="underline"
          >
            Saiyam Jain
          </a>
          {') '}
        </div>
        <div className="mt-1">
          In Support with{' '}
          <a
            href="https://sntciitbhu.co.in/"
            target="_blank"
            className="underline"
          >
            SNTC IIT BHU
          </a>{' '}
          and{' '}
          <a
            href="https://www.copsiitbhu.co.in/"
            target="_blank"
            className="underline"
          >
            COPS IIT BHU
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer

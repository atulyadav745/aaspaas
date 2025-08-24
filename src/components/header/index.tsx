import Menu from './menu'
import Logo from './Logo'
import SearchBar from './SearchBar'
import { authOptions } from '@/lib/auth'
import { getServerSession } from 'next-auth'
import UserAccountBtn from './user/UserAccountBtn'
import LoginBtn from './user/LoginBtn'

const Header = async () => {
  const session = await getServerSession(authOptions)
  return (
    <header className="md:fixed left-0 right-0 top-0 md:bg-palette-fill shadow-sm md:pt-4 z-[1000]">
      <div className="flex flex-row md:flex-col md:px-4 mb-2">
        <div className="flex items-center justify-between md:order-2 md:mt-2  relative">
          <Menu />
        </div>
        <div className="mb-2 mt-4 md:mt-0 flex flex-grow items-center md:order-1">
          <div className="hidden md:block">
            <Logo />
          </div>
          <div className="flex flex-grow justify-center">
            <SearchBar />
          </div>
          {session?.user ? <UserAccountBtn /> : <LoginBtn />}
        </div>
      </div>
    </header>
  )
}

export default Header

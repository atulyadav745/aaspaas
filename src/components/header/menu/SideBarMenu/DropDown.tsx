import { CSSProperties, useState } from 'react'
import Link from 'next/link'
import { HiChevronUp, HiChevronDown } from 'react-icons/hi'
import { IDropDown } from '@/lib/types/dropDown'
import { useDispatch } from 'react-redux'
import { sideNavBarActions } from '@/store/sideNavBar-slice'
import { useSelector } from 'react-redux'
import { IActiveMenuItemRootState } from '@/lib/types/activeMenuItem'
import { useAnimatedMount } from '@/hooks/useAnimatedMount'

interface Props {
  dropDown: IDropDown
}
const DropDown = ({ dropDown }: Props) => {
  const [openDropdown, setOpenDropDown] = useState(false)
  const dispatch = useDispatch()
  let ArrowDirection = !openDropdown ? HiChevronDown : HiChevronUp

  const activeMenuItemText = useSelector(
    (state: IActiveMenuItemRootState) => state.activeMenuItem.activeMenuItemText
  )

  const closeNavbar = () => {
    document.body.style.overflow = 'auto'
    dispatch(sideNavBarActions.closeNavbar())
  }

  const mountedStyle: CSSProperties = {
    transform: 'translateX(0px)',
    transition: `transform 300ms ease-in-out`,
  }
  const unmountedStyle: CSSProperties = {
    transform: 'translateX(-100%)',
    transition: `transform 300ms ease-in-out`,
  }
  const { showComponent, style } = useAnimatedMount(
    openDropdown,
    300,
    mountedStyle,
    unmountedStyle
  )

  return (
    <div className="origin-top">
      <div
        className="flex items-center cursor-pointer py-4 px-6"
        onClick={() => setOpenDropDown((prevState) => !prevState)}
      >
        <h3 className="mr-3 text-md font-bold grow">{`${dropDown.name}`}</h3>
        <ArrowDirection style={{ fontSize: '1.5rem' }} />
      </div>
      {showComponent && (
        <div
          className="origin-top ml-8 px-2 border-l-4 border-slate-400"
          style={style}
        >
          {dropDown.subsubcategories.map((item, index) => {
            return (
              <div className="pl-6 py-3" key={`${item.name}-${index}`}>
                <Link
                  href={`/${activeMenuItemText}/${dropDown.name}/${item.name}`}
                >
                  <div onClick={closeNavbar}>{item.name}</div>
                </Link>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

DropDown.displayName = 'DropDown'
export default DropDown

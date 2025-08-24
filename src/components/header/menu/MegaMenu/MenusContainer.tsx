import { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { activeMenuItemActions } from '@/store/activeMenuItem-slice'
import menuItems from '@/mock/menuItems'
import MenuItems from '../MenuItems'
import { IDropDown } from '@/lib/types/dropDown'
import SubMenu from './SubMenu'
const MenusContainer = () => {
  const [subMenuItems, setSubMenuItems] = useState<IDropDown[]>()
  const dispatch = useDispatch()
  function activeItem(
    submenuList: IDropDown[] | undefined,
    activeItemIndex: number,
    activeItemName: string
  ) {
    setSubMenuItems(submenuList)
    dispatch(activeMenuItemActions.setActiveMenuItemIndex(activeItemIndex))
    dispatch(activeMenuItemActions.setActiveMenuItemText(activeItemName))
  }

  useEffect(() => {
    setSubMenuItems(menuItems[0].subcategories)
    return () => {
      dispatch(activeMenuItemActions.setActiveMenuItemIndex(0))
      dispatch(activeMenuItemActions.setActiveMenuItemText('digital'))
    }
  }, [dispatch])

  return (
    <div className=" flex">
      <nav className="md:w-80 md:py-4 border-r-2 border-slate-300">
        <MenuItems onMouseOver={activeItem} />
      </nav>
      <SubMenu subMenuItems={subMenuItems} />
    </div>
  )
}

export default MenusContainer

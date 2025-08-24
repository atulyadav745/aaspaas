/* eslint-disable no-unused-vars */
import React from 'react'
import { useSelector } from 'react-redux'
import menuItems from '@/mock/menuItems'
import { HiChevronRight } from 'react-icons/hi'
import { IDropDown } from '@/lib/types/dropDown'
import { useWindowDimensions } from '@/hooks/useWindowDimensions'
import { IActiveMenuItemRootState } from '@/lib/types/activeMenuItem'

interface Props {
  onClick?: (
    submenu: IDropDown[] | undefined,
    activeItemName: string,
    index: number
  ) => void
  onMouseOver?: (
    submenu: IDropDown[] | undefined,
    index: number,
    activeItemName: string
  ) => void
}

const MenuItems: React.FC<Props> = (props) => {
  const { width } = useWindowDimensions()

  function onMenuItemClickHandler(
    subcategories: IDropDown[] | undefined,
    name: string,
    index: number
  ) {
    props.onClick && props.onClick(subcategories, name, index)
  }

  const activeMenuItemIndex = useSelector(
    (state: IActiveMenuItemRootState) =>
      state.activeMenuItem.activeMenuItemIndex
  )
  return (
    <ul className="rounded-lg">
      {menuItems.map((item, index) => {
        return (
          <li
            className="py-3 md:py-3 transition-color duration-300 hover:text-palette-primary font-bold"
            key={item.name}
          >
            {width <= 768 ? (
              <div
                className={`flex items-center mt-3 px-5  cursor-pointer text-sm ${
                  index === activeMenuItemIndex ? 'md:text-palette-primary' : ''
                }`}
                onClick={() =>
                  onMenuItemClickHandler(item.subcategories, item.name, index)
                }
                onMouseOver={() =>
                  props.onMouseOver?.(item.subcategories, index, item.name)
                }
              >
                <item.icon className="w-6 h-6" />
                <div
                  className={`mx-4 grow ${
                    !item.subcategories ? 'text-gray-400 font-normal' : ''
                  }`}
                >
                  {item.name}
                </div>
                {item.subcategories ? (
                  <HiChevronRight style={{ fontSize: '1rem' }} />
                ) : null}
              </div>
            ) : (
              <div
                className={`flex items-center mt-3 px-5  cursor-pointer text-sm ${
                  index === activeMenuItemIndex ? 'md:text-palette-primary' : ''
                }`}
                onClick={() =>
                  onMenuItemClickHandler(item.subcategories, item.name, index)
                }
                onMouseOver={() =>
                  props.onMouseOver?.(item.subcategories, index, item.name)
                }
              >
                <item.icon className="w-6 h-6" />
                <div
                  className={`mx-4 grow ${
                    !item.subcategories ? 'text-gray-400 font-normal' : ''
                  }`}
                >
                  {item.name}
                </div>
                {item.subcategories ? (
                  <HiChevronRight style={{ fontSize: '1rem' }} />
                ) : null}
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export default MenuItems

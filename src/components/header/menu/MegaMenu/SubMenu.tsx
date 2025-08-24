import React from 'react'
import Link from 'next/link'
import { IDropDown } from '@/lib/types/dropDown'
import { useDispatch, useSelector } from 'react-redux'
import { megaMenuActions } from '@/store/megaMenu-slice'
import { IActiveMenuItemRootState } from '@/lib/types/activeMenuItem'
import { HiChevronRight } from 'react-icons/hi'

interface Props {
  subMenuItems: IDropDown[] | undefined
}
const SubMenu: React.FC<Props> = ({ subMenuItems }) => {
  const dispatch = useDispatch()

  const activeMenuItemText = useSelector(
    (state: IActiveMenuItemRootState) => state.activeMenuItem.activeMenuItemText
  )

  return (
    <div className="flex flex-col px-6 py-5 w-full">
      <div className="flex items-center hover:text-palette-primary transition-color duration-300">
        {subMenuItems ? (
          <>
            <Link
              href={`/${activeMenuItemText}`}
              className="block lrt:mr-4 text-[16px] "
              onClick={() => dispatch(megaMenuActions.closeMegaMenu())}
            >
              See All Product
            </Link>
            <HiChevronRight style={{ fontSize: '1rem', color: 'inherit' }} />
          </>
        ) : null}
      </div>
      <br />
      <div className="relative grow md:columns-[188px] xl:columns-3 xl:max-w-4xl    ">
        {subMenuItems && activeMenuItemText ? (
          <>
            {subMenuItems.map((menuTitle, index) => {
              return (
                <div className="py-3" key={`${menuTitle}-${index}`}>
                  <Link
                    href={`/${activeMenuItemText}/${menuTitle.name}`}
                    className="block text-sm mr-10 font-bold px-2 border-l-4 border-palette-primary rounded-sm hover:text-palette-primary transition-color duration-300"
                    onClick={() => dispatch(megaMenuActions.closeMegaMenu())}
                  >
                    {`${menuTitle.name}`}
                  </Link>
                  {menuTitle.subsubcategories.map((subTitle, index) => {
                    return (
                      <Link
                        href={`/${activeMenuItemText}/${menuTitle.name}/${subTitle.name}`}
                        key={`${subTitle.name}-${index}`}
                        className="block py-2 hover:text-palette-primary transition-color duration-200"
                        onClick={() =>
                          dispatch(megaMenuActions.closeMegaMenu())
                        }
                      >
                        {`${subTitle.name}`}
                      </Link>
                    )
                  })}
                </div>
              )
            })}
          </>
        ) : (
          <p className="text-sm text-palette-mute absolute top-[45%] left-[30%]">
            There are no products in this category yet! New products will be
            added soon.
          </p>
        )}
      </div>
    </div>
  )
}

export default SubMenu

import { BsLaptop, BsBook } from 'react-icons/bs'
import {
  IoShirtOutline,
  IoShirtSharp,
  IoCalculatorOutline,
} from 'react-icons/io5'
import {
  MdOutlineToys,
  MdOutlineWindPower,
  // MdWhatshot,
  // MdOutlineBedroomChild,
} from 'react-icons/md'
import { AiOutlineHome } from 'react-icons/ai'
import { BiFootball } from 'react-icons/bi'
import { ImMobile } from 'react-icons/im'
import { FiMonitor, FiHeadphones } from 'react-icons/fi'
// import { GiLargeDress, GiPirateCoat } from 'react-icons/gi'
import { GiLargeDress } from 'react-icons/gi'
import { FaBaby, FaRedhat } from 'react-icons/fa'
// import { LiaBookSolid } from 'react-icons/lia'
import { RxRulerSquare } from 'react-icons/rx'
import { TbDeviceSpeaker } from 'react-icons/tb'
import { RiMotorbikeFill } from 'react-icons/ri'
import { menuItem } from '@/lib/types/menuItems'

const menuItems: menuItem[] = [
  {
    id: 1,
    name: 'Electronics',
    icon: BsLaptop,
    subcategories: [
      {
        id: 11,
        name: 'Computer, Laptop and Accessories',
        icon: BsLaptop,
        subsubcategories: [
          {
            id: 111,
            name: 'Windows - Laptop',
            hierarchy: [
              'Electronics',
              'Computer, Laptop and Accessories',
              'Windows - Laptop',
            ],
          },
          {
            id: 112,
            name: 'MacBook',
            hierarchy: [
              'Electronics',
              'Computer, Laptop and Accessories',
              'MacBook',
            ],
          },
          {
            id: 113,
            name: 'Monitor',
            hierarchy: [
              'Electronics',
              'Computer, Laptop and Accessories',
              'Monitor',
            ],
          },
          {
            id: 114,
            name: 'Cables',
            hierarchy: [
              'Electronics',
              'Computer, Laptop and Accessories',
              'Cables',
            ],
          },
          {
            id: 115,
            name: 'Mouse',
            hierarchy: [
              'Electronics',
              'Computer, Laptop and Accessories',
              'Mouse',
            ],
          },
          {
            id: 116,
            name: 'Keyboard',
            hierarchy: [
              'Electronics',
              'Computer, Laptop and Accessories',
              'Keyboard',
            ],
          },
          {
            id: 117,
            name: 'Charger',
            hierarchy: [
              'Electronics',
              'Computer, Laptop and Accessories',
              'Charger',
            ],
          },
          {
            id: 118,
            name: 'Gaming Controller',
            hierarchy: [
              'Electronics',
              'Computer, Laptop and Accessories',
              'Gaming Controller',
            ],
          },
          {
            id: 119,
            name: 'Cooling Pad',
            hierarchy: [
              'Electronics',
              'Computer, Laptop and Accessories',
              'Cooling Pad',
            ],
          },
          {
            id: 1110,
            name: 'Miscellaneous',
            hierarchy: [
              'Electronics',
              'Computer, Laptop and Accessories',
              'Miscellaneous',
            ],
          },
        ],
      },
      {
        id: 12,
        name: 'Mobile, Tablets and Accessories',
        icon: ImMobile,
        subsubcategories: [
          {
            id: 121,
            name: 'Android Phones',
            hierarchy: [
              'Electronics',
              'Mobile, Tablets and Accessories',
              'Android Phones',
            ],
          },
          {
            id: 122,
            name: 'iPhone',
            hierarchy: [
              'Electronics',
              'Mobile, Tablets and Accessories',
              'iPhone',
            ],
          },
          {
            id: 123,
            name: 'Android Tablet',
            hierarchy: [
              'Electronics',
              'Mobile, Tablets and Accessories',
              'Android Tablet',
            ],
          },
          {
            id: 124,
            name: 'iPad',
            hierarchy: [
              'Electronics',
              'Mobile, Tablets and Accessories',
              'iPad',
            ],
          },
          {
            id: 125,
            name: 'Charger',
            hierarchy: [
              'Electronics',
              'Mobile, Tablets and Accessories',
              'Charger',
            ],
          },
          {
            id: 126,
            name: 'Miscellaneous',
            hierarchy: [
              'Electronics',
              'Mobile, Tablets and Accessories',
              'Miscellaneous',
            ],
          },
        ],
      },
      {
        id: 13,
        name: 'Earphones, Earbuds and Speakers',
        icon: FiMonitor,
        subsubcategories: [
          {
            id: 131,
            name: 'Wired - Earphones',
            hierarchy: [
              'Electronics',
              'Earphones, Earbuds and Speakers',
              'Wired - Earphones',
            ],
          },
          {
            id: 132,
            name: 'NeckBands',
            hierarchy: [
              'Electronics',
              'Earphones, Earbuds and Speakers',
              'NeckBands',
            ],
          },
          {
            id: 133,
            name: 'EarBuds',
            hierarchy: [
              'Electronics',
              'Earphones, Earbuds and Speakers',
              'EarBuds',
            ],
          },
          {
            id: 134,
            name: 'AirPods',
            hierarchy: [
              'Electronics',
              'Earphones, Earbuds and Speakers',
              'AirPods',
            ],
          },
          {
            id: 135,
            name: 'Headphones',
            hierarchy: [
              'Electronics',
              'Earphones, Earbuds and Speakers',
              'Headphones',
            ],
          },
          {
            id: 136,
            name: 'Speaker',
            hierarchy: [
              'Electronics',
              'Earphones, Earbuds and Speakers',
              'Speaker',
            ],
          },
          {
            id: 137,
            name: 'Miscellaneous',
            hierarchy: [
              'Electronics',
              'Earphones, Earbuds and Speakers',
              'Miscellaneous',
            ],
          },
        ],
      },
      {
        id: 14,
        name: 'Miscellaneous',
        icon: FiHeadphones,
        subsubcategories: [
          {
            id: 141,
            name: 'Smart Watch',
            hierarchy: ['Electronics', 'Miscellaneous', 'Smart Watch'],
          },
          {
            id: 142,
            name: 'Power Bank',
            hierarchy: ['Electronics', 'Miscellaneous', 'Power Bank'],
          },
          {
            id: 143,
            name: 'Hard Drive and SSD',
            hierarchy: ['Electronics', 'Miscellaneous', 'Hard Drive and SSD'],
          },
          {
            id: 144,
            name: 'SD card and PenDrive',
            hierarchy: ['Electronics', 'Miscellaneous', 'SD card and PenDrive'],
          },
          {
            id: 145,
            name: 'Other',
            hierarchy: ['Electronics', 'Miscellaneous', 'Other'],
          },
        ],
      },
    ],
  },
  {
    id: 2,
    name: 'Electrical Appliances',
    icon: MdOutlineWindPower,
    subcategories: [
      {
        id: 21,
        name: 'Coolers',
        icon: GiLargeDress,
        subsubcategories: [
          {
            id: 211,
            name: 'Desert (Metal) Cooler',
            hierarchy: [
              'Electrical Appliances',
              'Coolers',
              'Desert (Metal) Cooler',
            ],
          },
          {
            id: 212,
            name: 'Plastic Cooler',
            hierarchy: ['Electrical Appliances', 'Coolers', 'Plastic Cooler'],
          },
          {
            id: 213,
            name: 'Window Cooler',
            hierarchy: ['Electrical Appliances', 'Coolers', 'Window Cooler'],
          },
          {
            id: 214,
            name: 'Tower Cooler',
            hierarchy: ['Electrical Appliances', 'Coolers', 'Tower Cooler'],
          },
          {
            id: 215,
            name: 'Other',
            hierarchy: ['Electrical Appliances', 'Coolers', 'Other'],
          },
        ],
      },
      {
        id: 22,
        name: 'Fans',
        icon: IoShirtSharp,
        subsubcategories: [
          {
            id: 221,
            name: 'Table Fan',
            hierarchy: ['Electrical Appliances', 'Fans', 'Table Fan'],
          },
          {
            id: 222,
            name: 'Wall-Mounted Fan',
            hierarchy: ['Electrical Appliances', 'Fans', 'Wall-Mounted Fan'],
          },
          {
            id: 223,
            name: 'Stand Fan',
            hierarchy: ['Electrical Appliances', 'Fans', 'Stand Fan'],
          },
          {
            id: 224,
            name: 'Other',
            hierarchy: ['Electrical Appliances', 'Fans', 'Other'],
          },
        ],
      },
      {
        id: 23,
        name: 'Heaters',
        icon: FaBaby,
        subsubcategories: [
          {
            id: 231,
            name: 'Room - Heater',
            hierarchy: ['Electrical Appliances', 'Heaters', 'Room - Heater'],
          },
          {
            id: 232,
            name: 'Blowers',
            hierarchy: ['Electrical Appliances', 'Heaters', 'Blowers'],
          },
          {
            id: 233,
            name: 'Other',
            hierarchy: ['Electrical Appliances', 'Heaters', 'Other'],
          },
        ],
      },
      {
        id: 24,
        name: 'Washing Machine',
        icon: FaBaby,
        subsubcategories: [
          {
            id: 241,
            name: 'Fully Automatic',
            hierarchy: [
              'Electrical Appliances',
              'Washing Machine',
              'Fully Automatic',
            ],
          },
          {
            id: 242,
            name: 'Semi Automatic',
            hierarchy: [
              'Electrical Appliances',
              'Washing Machine',
              'Semi Automatic',
            ],
          },
          {
            id: 243,
            name: 'Manual',
            hierarchy: ['Electrical Appliances', 'Washing Machine', 'Manual'],
          },
          {
            id: 244,
            name: 'Other',
            hierarchy: ['Electrical Appliances', 'Washing Machine', 'Other'],
          },
        ],
      },
      {
        id: 25,
        name: 'Miscellaneous',
        icon: FaRedhat,
        subsubcategories: [
          {
            id: 251,
            name: 'Kettle',
            hierarchy: ['Electrical Appliances', 'Miscellaneous', 'Kettle'],
          },
          {
            id: 252,
            name: 'Induction Cooktop',
            hierarchy: [
              'Electrical Appliances',
              'Miscellaneous',
              'Induction Cooktop',
            ],
          },
          {
            id: 253,
            name: 'Electric Iron',
            hierarchy: [
              'Electrical Appliances',
              'Miscellaneous',
              'Electric Iron',
            ],
          },
          {
            id: 254,
            name: 'Printer',
            hierarchy: ['Electrical Appliances', 'Miscellaneous', 'Printer'],
          },
          {
            id: 255,
            name: 'Extension Board',
            hierarchy: [
              'Electrical Appliances',
              'Miscellaneous',
              'Extension Board',
            ],
          },
          {
            id: 256,
            name: 'Egg Boiler',
            hierarchy: ['Electrical Appliances', 'Miscellaneous', 'Egg Boiler'],
          },
          {
            id: 257,
            name: 'Other',
            hierarchy: ['Electrical Appliances', 'Miscellaneous', 'Other'],
          },
        ],
      },
    ],
  },
  {
    id: 3,
    name: 'Books, Stationery and Art',
    icon: BsBook,
    subcategories: [
      {
        id: 31,
        name: 'Books',
        icon: GiLargeDress,
        subsubcategories: [
          {
            id: 311,
            name: 'Text Books',
            hierarchy: ['Books, Stationery and Art', 'Books', 'Text Books'],
          },
          {
            id: 312,
            name: 'Non-Fiction',
            hierarchy: ['Books, Stationery and Art', 'Books', 'Non-Fiction'],
          },
          {
            id: 313,
            name: 'Fiction',
            hierarchy: ['Books, Stationery and Art', 'Books', 'Fiction'],
          },
          {
            id: 314,
            name: 'Manga and Comics',
            hierarchy: [
              'Books, Stationery and Art',
              'Books',
              'Manga and Comics',
            ],
          },
          {
            id: 315,
            name: 'Other',
            hierarchy: ['Books, Stationery and Art', 'Books', 'Other'],
          },
        ],
      },
      {
        id: 32,
        name: 'Stationery',
        icon: IoShirtSharp,
        subsubcategories: [
          {
            id: 321,
            name: 'Pens, Pencils and Markers',
            hierarchy: [
              'Books, Stationery and Art',
              'Stationery',
              'Pens, Pencils and Markers',
            ],
          },
          {
            id: 322,
            name: 'Notebooks and Copies',
            hierarchy: [
              'Books, Stationery and Art',
              'Stationery',
              'Notebooks and Copies',
            ],
          },
          {
            id: 323,
            name: 'Geometry Box',
            hierarchy: [
              'Books, Stationery and Art',
              'Stationery',
              'Geometry Box',
            ],
          },
          {
            id: 324,
            name: 'Calculators',
            hierarchy: [
              'Books, Stationery and Art',
              'Stationery',
              'Calculators',
            ],
          },
          {
            id: 325,
            name: 'Other',
            hierarchy: ['Books, Stationery and Art', 'Stationery', 'Other'],
          },
        ],
      },
      {
        id: 33,
        name: 'Tools and Kits',
        icon: FaBaby,
        subsubcategories: [
          {
            id: 331,
            name: 'Engineering Drawing Kit',
            hierarchy: [
              'Books, Stationery and Art',
              'Tools and Kits',
              'Engineering Drawing Kit',
            ],
          },
          {
            id: 332,
            name: 'Mini Drafter',
            hierarchy: [
              'Books, Stationery and Art',
              'Tools and Kits',
              'Mini Drafter',
            ],
          },
          {
            id: 333,
            name: 'Roller Scale',
            hierarchy: [
              'Books, Stationery and Art',
              'Tools and Kits',
              'Roller Scale',
            ],
          },
          {
            id: 334,
            name: 'French Curves',
            hierarchy: [
              'Books, Stationery and Art',
              'Tools and Kits',
              'French Curves',
            ],
          },
          {
            id: 335,
            name: 'Sheet Holder',
            hierarchy: [
              'Books, Stationery and Art',
              'Tools and Kits',
              'Sheet Holder',
            ],
          },
          {
            id: 336,
            name: 'Other',
            hierarchy: ['Books, Stationery and Art', 'Tools and Kits', 'Other'],
          },
        ],
      },
      {
        id: 34,
        name: 'Notes and Question Papers',
        icon: FaBaby,
        subsubcategories: [
          {
            id: 341,
            name: 'Handwritten Notes',
            hierarchy: [
              'Books, Stationery and Art',
              'Notes and Question Papers',
              'Handwritten Notes',
            ],
          },
          {
            id: 342,
            name: 'Question Papers and PYQs',
            hierarchy: [
              'Books, Stationery and Art',
              'Notes and Question Papers',
              'Question Papers and PYQs',
            ],
          },
          {
            id: 343,
            name: 'Other',
            hierarchy: [
              'Books, Stationery and Art',
              'Notes and Question Papers',
              'Other',
            ],
          },
        ],
      },
      {
        id: 35,
        name: 'Art',
        icon: FaBaby,
        subsubcategories: [
          {
            id: 341,
            name: 'Painting Supplies',
            hierarchy: [
              'Books, Stationery and Art',
              'Art',
              'Painting Supplies',
            ],
          },
          {
            id: 342,
            name: 'Crafts - DIY',
            hierarchy: ['Books, Stationery and Art', 'Art', 'Crafts - DIY'],
          },
          {
            id: 343,
            name: 'Other',
            hierarchy: ['Books, Stationery and Art', 'Art', 'Other'],
          },
        ],
      },
    ],
  },
  {
    id: 4,
    name: 'Bikes, Scooty and Cycles',
    icon: MdOutlineToys,
    subcategories: [
      {
        id: 41,
        name: 'Bikes',
        icon: GiLargeDress,
        subsubcategories: [
          {
            id: 411,
            name: 'Sports Bike',
            hierarchy: ['Bikes, Scooty and Cycles', 'Bikes', 'Sports Bike'],
          },
          {
            id: 412,
            name: 'General Bikes',
            hierarchy: ['Bikes, Scooty and Cycles', 'Bikes', 'General Bikes'],
          },
          {
            id: 413,
            name: 'Other',
            hierarchy: ['Bikes, Scooty and Cycles', 'Bikes', 'Other'],
          },
        ],
      },
      {
        id: 42,
        name: 'Scooty',
        icon: IoShirtSharp,
        subsubcategories: [
          {
            id: 421,
            name: 'General Scooty',
            hierarchy: ['Bikes, Scooty and Cycles', 'Scooty', 'General Scooty'],
          },
          {
            id: 422,
            name: 'Electric Scooty',
            hierarchy: [
              'Bikes, Scooty and Cycles',
              'Scooty',
              'Electric Scooty',
            ],
          },
          {
            id: 423,
            name: 'Other',
            hierarchy: ['Bikes, Scooty and Cycles', 'Scooty', 'Other'],
          },
        ],
      },
      {
        id: 43,
        name: 'Cycles',
        icon: IoShirtSharp,
        subsubcategories: [
          {
            id: 431,
            name: 'Cycle without Carrier',
            hierarchy: [
              'Bikes, Scooty and Cycles',
              'Cycles',
              'Cycle without Carrier',
            ],
          },
          {
            id: 432,
            name: 'Cycle with Carrier',
            hierarchy: [
              'Bikes, Scooty and Cycles',
              'Cycles',
              'Cycle with Carrier',
            ],
          },
          {
            id: 433,
            name: 'Gear Cycle',
            hierarchy: ['Bikes, Scooty and Cycles', 'Cycles', 'Gear Cycle'],
          },
          {
            id: 434,
            name: 'Other',
            hierarchy: ['Bikes, Scooty and Cycles', 'Cycles', 'Other'],
          },
        ],
      },
    ],
  },
  {
    id: 5,
    name: 'Room Essentials and Decorations',
    icon: AiOutlineHome,
    subcategories: [
      {
        id: 51,
        name: 'Furniture',
        icon: GiLargeDress,
        subsubcategories: [
          {
            id: 511,
            name: 'Chair',
            hierarchy: [
              'Room Essentials and Decorations',
              'Furniture',
              'Chair',
            ],
          },
          {
            id: 512,
            name: 'Table',
            hierarchy: [
              'Room Essentials and Decorations',
              'Furniture',
              'Table',
            ],
          },
          {
            id: 513,
            name: 'Other',
            hierarchy: [
              'Room Essentials and Decorations',
              'Furniture',
              'Other',
            ],
          },
        ],
      },
      {
        id: 52,
        name: 'Decoration',
        icon: IoShirtSharp,
        subsubcategories: [
          {
            id: 521,
            name: 'Wall Arts',
            hierarchy: [
              'Room Essentials and Decorations',
              'Decoration',
              'Wall Arts',
            ],
          },
          {
            id: 522,
            name: 'Showpiece or Figurine',
            hierarchy: [
              'Room Essentials and Decorations',
              'Decoration',
              'Showpiece or Figurine',
            ],
          },
          {
            id: 523,
            name: 'Posters',
            hierarchy: [
              'Room Essentials and Decorations',
              'Decoration',
              'Posters',
            ],
          },
          {
            id: 524,
            name: 'RGB and Lights',
            hierarchy: [
              'Room Essentials and Decorations',
              'Decoration',
              'RGB and Lights',
            ],
          },
          {
            id: 525,
            name: 'Plants',
            hierarchy: [
              'Room Essentials and Decorations',
              'Decoration',
              'Plants',
            ],
          },
          {
            id: 526,
            name: 'Wallpapers',
            hierarchy: [
              'Room Essentials and Decorations',
              'Decoration',
              'Wallpapers',
            ],
          },
          {
            id: 527,
            name: 'Other',
            hierarchy: [
              'Room Essentials and Decorations',
              'Decoration',
              'Other',
            ],
          },
        ],
      },
      {
        id: 53,
        name: 'Essentials',
        icon: IoShirtSharp,
        subsubcategories: [
          {
            id: 531,
            name: 'Bed Study Table',
            hierarchy: [
              'Room Essentials and Decorations',
              'Essentials',
              'Bed Study Table',
            ],
          },
          {
            id: 532,
            name: 'Mirrors',
            hierarchy: [
              'Room Essentials and Decorations',
              'Essentials',
              'Mirrors',
            ],
          },
          {
            id: 533,
            name: 'Mattress',
            hierarchy: [
              'Room Essentials and Decorations',
              'Essentials',
              'Mattress',
            ],
          },
          {
            id: 534,
            name: 'Floor Mats and Rugs',
            hierarchy: [
              'Room Essentials and Decorations',
              'Essentials',
              'Floor Mats and Rugs',
            ],
          },
          {
            id: 535,
            name: 'Table Lamps',
            hierarchy: [
              'Room Essentials and Decorations',
              'Essentials',
              'Table Lamps',
            ],
          },
          {
            id: 536,
            name: 'Curtains',
            hierarchy: [
              'Room Essentials and Decorations',
              'Essentials',
              'Curtains',
            ],
          },
          {
            id: 537,
            name: 'Other',
            hierarchy: [
              'Room Essentials and Decorations',
              'Essentials',
              'Other',
            ],
          },
        ],
      },
      {
        id: 54,
        name: 'Miscellaneous',
        icon: IoShirtSharp,
        subsubcategories: [
          {
            id: 541,
            name: 'Other',
            hierarchy: [
              'Room Essentials and Decorations',
              'Miscellaneous',
              'Other',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 6,
    name: 'Sports Gear',
    icon: BiFootball,
    subcategories: [
      {
        id: 61,
        name: 'Cricket',
        icon: GiLargeDress,
        subsubcategories: [
          {
            id: 611,
            name: 'Bat',
            hierarchy: ['Sports Gear', 'Cricket', 'Bat'],
          },
          {
            id: 612,
            name: 'Ball',
            hierarchy: ['Sports Gear', 'Cricket', 'Ball'],
          },
          {
            id: 613,
            name: 'Wicket',
            hierarchy: ['Sports Gear', 'Cricket', 'Wicket'],
          },
          {
            id: 614,
            name: 'Gloves',
            hierarchy: ['Sports Gear', 'Cricket', 'Gloves'],
          },
          {
            id: 615,
            name: 'Helmet',
            hierarchy: ['Sports Gear', 'Cricket', 'Helmet'],
          },
          {
            id: 616,
            name: 'Pads',
            hierarchy: ['Sports Gear', 'Cricket', 'Pads'],
          },
          {
            id: 617,
            name: 'Other',
            hierarchy: ['Sports Gear', 'Cricket', 'Other'],
          },
        ],
      },
      {
        id: 62,
        name: 'Football',
        icon: IoShirtSharp,
        subsubcategories: [
          {
            id: 621,
            name: 'Ball',
            hierarchy: ['Sports Gear', 'Football', 'Ball'],
          },
          {
            id: 622,
            name: 'Shoes',
            hierarchy: ['Sports Gear', 'Football', 'Shoes'],
          },
          {
            id: 623,
            name: 'Other',
            hierarchy: ['Sports Gear', 'Football', 'Other'],
          },
        ],
      },
      {
        id: 63,
        name: 'Badminton',
        icon: IoShirtSharp,
        subsubcategories: [
          {
            id: 631,
            name: 'Racket',
            hierarchy: ['Sports Gear', 'Badminton', 'Racket'],
          },
          {
            id: 632,
            name: 'Shuttlecock',
            hierarchy: ['Sports Gear', 'Badminton', 'Shuttlecock'],
          },
          {
            id: 633,
            name: 'Non Marking Shoes',
            hierarchy: ['Sports Gear', 'Badminton', 'Non Marking Shoes'],
          },
          {
            id: 634,
            name: 'Other',
            hierarchy: ['Sports Gear', 'Badminton', 'Other'],
          },
        ],
      },
      {
        id: 64,
        name: 'Table Tennis',
        icon: IoShirtSharp,
        subsubcategories: [
          {
            id: 641,
            name: 'Racket',
            hierarchy: ['Sports Gear', 'Table Tennis', 'Racket'],
          },
          {
            id: 642,
            name: 'Ball',
            hierarchy: ['Sports Gear', 'Table Tennis', 'Ball'],
          },
          {
            id: 643,
            name: 'Other',
            hierarchy: ['Sports Gear', 'Table Tennis', 'Other'],
          },
        ],
      },
      {
        id: 65,
        name: 'Miscellaneous',
        icon: IoShirtSharp,
        subsubcategories: [
          {
            id: 651,
            name: 'Other',
            hierarchy: ['Sports Gear', 'Miscellaneous', 'Other'],
          },
        ],
      },
    ],
  },
  {
    id: 7,
    name: 'Fashion and Clothing',
    icon: IoShirtOutline,
    subcategories: [
      {
        id: 71,
        name: 'For Interview',
        icon: GiLargeDress,
        subsubcategories: [
          {
            id: 711,
            name: 'Coat, Blazer and Pant',
            hierarchy: [
              'Fashion and Clothing',
              'For Interview',
              'Coat, Blazer and Pant',
            ],
          },
          {
            id: 712,
            name: 'Formal Shoes',
            hierarchy: [
              'Fashion and Clothing',
              'For Interview',
              'Formal Shoes',
            ],
          },
          {
            id: 713,
            name: 'Tie',
            hierarchy: ['Fashion and Clothing', 'For Interview', 'Tie'],
          },
          {
            id: 714,
            name: 'Other',
            hierarchy: ['Fashion and Clothing', 'For Interview', 'Other'],
          },
        ],
      },
      {
        id: 72,
        name: 'Merchandise',
        icon: IoShirtSharp,
        subsubcategories: [
          {
            id: 721,
            name: 'Clubs Merchandise',
            hierarchy: [
              'Fashion and Clothing',
              'Merchandise',
              'Clubs Merchandise',
            ],
          },
          {
            id: 722,
            name: 'Anime Merchandise',
            hierarchy: [
              'Fashion and Clothing',
              'Merchandise',
              'Anime Merchandise',
            ],
          },
          {
            id: 723,
            name: 'Other',
            hierarchy: ['Fashion and Clothing', 'Merchandise', 'Other'],
          },
        ],
      },
      {
        id: 73,
        name: 'Ethnic Wear',
        icon: IoShirtSharp,
        subsubcategories: [
          {
            id: 731,
            name: 'Kurta | Kurti',
            hierarchy: ['Fashion and Clothing', 'Ethnic Wear', 'Kurta | Kurti'],
          },
          {
            id: 732,
            name: 'Ethnic Sets',
            hierarchy: ['Fashion and Clothing', 'Ethnic Wear', 'Ethnic Sets'],
          },
          {
            id: 733,
            name: 'Other',
            hierarchy: ['Fashion and Clothing', 'Ethnic Wear', 'Other'],
          },
        ],
      },
      {
        id: 74,
        name: 'Miscellaneous',
        icon: IoShirtSharp,
        subsubcategories: [
          {
            id: 741,
            name: 'Other',
            hierarchy: ['Fashion and Clothing', 'Miscellaneous', 'Other'],
          },
        ],
      },
    ],
  },
]

export default menuItems

export const extraMenu = [
  {
    title: 'Bikes & Scooty',
    icon: RiMotorbikeFill,
    href: '/Bikes, Scooty and Cycles',
  },
  {
    title: 'Coolers',
    icon: TbDeviceSpeaker,
    href: '/Electrical Appliances/Coolers',
  },
  {
    title: 'Calculator',
    icon: IoCalculatorOutline,
    href: '/Books, Stationery and Art/Stationery/Calculators',
  },
  {
    title: 'ED Kits',
    icon: RxRulerSquare,
    href: '/Books, Stationery and Art/Tools and Kits/Engineering Drawing Kit',
  },
  // {
  //   title: 'Notes',
  //   icon: LiaBookSolid,
  //   href: '/Books, Stationery and Art/Notes and Question Papers',
  // },
  // {
  //   title: 'Interview Clothes',
  //   icon: GiPirateCoat,
  //   href: '/Fashion and Clothing/For Interview',
  // },
  // {
  //   title: 'Heaters',
  //   icon: MdWhatshot,
  //   href: '/Electrical Appliances/Heaters',
  // },
  // {
  //   title: 'Room Essentials',
  //   icon: MdOutlineBedroomChild,
  //   href: '/Room Essentials and Decorations/Essentials',
  // },
]

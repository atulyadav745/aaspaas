import Listed from './_UI/Listed'
import Sold from './_UI/Sold'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/Tabs'

const Page = () => {
  return (
    <div className="container mx-auto flex h-full max-w-7xl items-center">
      <div className="relative h-fit w-full space-y-6 rounded-lg bg-white p-4">
        <Tabs defaultValue="listed" className="w-full">
          <TabsList className="mb-6 grid w-full grid-cols-2">
            <TabsTrigger
              value="listed"
              className={`whitespace-nowrap py-2 text-lg font-semibold data-[state=active]:border-b-4 data-[state=active]:border-palette-primary data-[state=inactive]:text-gray-500 sm:text-2xl`}
            >
              Listed Products
            </TabsTrigger>
            <TabsTrigger
              value="sold"
              className={`whitespace-nowrap py-2 text-lg font-semibold data-[state=active]:border-b-4 data-[state=active]:border-palette-primary data-[state=inactive]:text-gray-500 sm:text-2xl`}
            >
              Sold Products
            </TabsTrigger>
          </TabsList>
          <TabsContent value="listed">
            <Listed />
          </TabsContent>
          <TabsContent value="sold">
            <Sold />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default Page

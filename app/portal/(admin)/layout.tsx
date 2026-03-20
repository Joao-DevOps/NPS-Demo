import { FilterNavLoadingProvider } from "@/components/portal/FilterNavLoading"
import { Sidebar } from "@/components/portal/Sidebar"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <FilterNavLoadingProvider>
      <div className="min-h-screen bg-slate-50">
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="min-w-0 flex-1">
            <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
              {children}
            </div>
          </main>
        </div>
      </div>
    </FilterNavLoadingProvider>
  )
}
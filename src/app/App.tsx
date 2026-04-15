import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Suspense, lazy } from "react"
import RootLayout from "@/app/RootLayout"

const HomePage = lazy(() => import("@/pages/home/HomePage"))
const ListingPage = lazy(() => import("@/pages/listing/ListingPage"))
const ProductPage = lazy(() => import("@/pages/product/ProductPage"))
const CartPage = lazy(() => import("@/pages/cart/CartPage"))
const CheckoutPage = lazy(() => import("@/pages/checkout/CheckoutPage"))
const AccountPage = lazy(() => import("@/pages/account/AccountPage"))
const SearchResultsPage = lazy(() => import("@/pages/search/SearchResultsPage"))
const AuthPage = lazy(() => import("@/pages/auth/AuthPage"))

function PageFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-[#3ab3e8]/30 border-t-[#1a3a6e] rounded-full animate-spin" />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Immersive routes — no global chrome */}
        <Route
          path="/auth"
          element={
            <Suspense fallback={<PageFallback />}>
              <AuthPage />
            </Suspense>
          }
        />

        {/* Routes with global chrome */}
        <Route element={<RootLayout />}>
          <Route
            path="/"
            element={
              <Suspense fallback={<PageFallback />}>
                <HomePage />
              </Suspense>
            }
          />
          <Route
            path="/categories/:slug?"
            element={
              <Suspense fallback={<PageFallback />}>
                <ListingPage />
              </Suspense>
            }
          />
          <Route
            path="/brands/:slug?"
            element={
              <Suspense fallback={<PageFallback />}>
                <ListingPage />
              </Suspense>
            }
          />
          <Route
            path="/deals"
            element={
              <Suspense fallback={<PageFallback />}>
                <ListingPage />
              </Suspense>
            }
          />
          <Route
            path="/product/:slug"
            element={
              <Suspense fallback={<PageFallback />}>
                <ProductPage />
              </Suspense>
            }
          />
          <Route
            path="/search"
            element={
              <Suspense fallback={<PageFallback />}>
                <SearchResultsPage />
              </Suspense>
            }
          />
          <Route
            path="/cart"
            element={
              <Suspense fallback={<PageFallback />}>
                <CartPage />
              </Suspense>
            }
          />
          <Route
            path="/checkout"
            element={
              <Suspense fallback={<PageFallback />}>
                <CheckoutPage />
              </Suspense>
            }
          />
          <Route
            path="/account/:tab?"
            element={
              <Suspense fallback={<PageFallback />}>
                <AccountPage />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

import type { AppProps } from "next/app";
import { TranslationProvider } from "../components/TranslationProvider/TranslationProvider";
import Language from "../components/Language";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SearchComponent from "./SearchComponent";
import { useRouter } from "next/router";
import { quizText } from "../TotalStrings";
import { useEffect, useState } from "react";
import NextProgress from "next-progress";
import ToggleButton from "../components/Toggle";
import useInIframe from "../hooks/useInIframe";
import ErrorBoundary from "../components/ErrorBoundary";
import { SearchVisibilityProvider } from '../components/SearchVisibilityProvider/SearchVisibilityProvider';
import { sendHeightToParent } from '../utils/iframeResizer';

export default function App({ Component, pageProps }: AppProps) {
  const inIframe = useInIframe();
  const [description, setDescription] = useState(quizText.searchDescription);
  const router = useRouter();
  const isAboutUsPage = router.asPath.includes("Aboutus");
  const [showError, setShowError] = useState(false);

  const descriptionBasedOnPage = () => {
    const isAccessoriesPage = router.asPath.includes("accessories");
    const isContactUsPage = router.asPath.includes("ContactUs");
    const isProductsPage = router.asPath.includes("product");
    if (isAccessoriesPage) {
      return quizText.compatibleAccessory;
    } else if (isContactUsPage) {
      return quizText.contactUs;
    } else if (isProductsPage) {
      return quizText.compatibleProducts;
    }
    return quizText.searchDescription;
  };

  useEffect(() => {
    const result = descriptionBasedOnPage();
    //const wwe =   fetch("https://api.ipify.org?format=json").then((response) =>response.json())

    setDescription(result);
  }, [router.asPath]);

  useEffect(() => {
    if (inIframe) {
      document.body.classList.add("iframe-hidden-scrollbar");
      
      // Initial height update
      sendHeightToParent();

      // Update height on content changes
      const resizeObserver = new ResizeObserver(() => {
        sendHeightToParent();
      });

      resizeObserver.observe(document.body);

      // Update height on route changes
      router.events.on('routeChangeComplete', sendHeightToParent);

      return () => {
        resizeObserver.disconnect();
        router.events.off('routeChangeComplete', sendHeightToParent);
      };
    } else {
      document.body.classList.remove("iframe-hidden-scrollbar");
    }
  }, [inIframe, router.events]);

  const handleError = () => {
    setShowError(true); // Set flag to true when error occurs
  };

  return (
    <SearchVisibilityProvider>
      <TranslationProvider>
        {isAboutUsPage || showError ? null : (
          <div className="relative">
            <SearchComponent searchDescription={description} />
            <div className="absolute" style={{ right: "20px", top: "20px" }}>
              <ToggleButton />
            </div>
          </div>
        )}
        <ToastContainer position="top-right" />
        <NextProgress
          color="#4e008e"
          height={10}
          options={{ showSpinner: false }}
        />
        <ErrorBoundary onError={handleError}>
          <Component {...pageProps} />
        </ErrorBoundary>
        <Language />
      </TranslationProvider>
    </SearchVisibilityProvider>
  );
}

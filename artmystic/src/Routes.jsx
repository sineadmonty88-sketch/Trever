import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import ArtworkDetailPurchase from './pages/artwork-detail-purchase';
import ArtworkGalleryBrowse from './pages/artwork-gallery-browse';
import MarketplaceHomepage from './pages/marketplace-homepage';
import UserAccountDashboard from './pages/user-account-dashboard';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<ArtworkDetailPurchase />} />
        <Route path="/artwork-detail-purchase" element={<ArtworkDetailPurchase />} />
        <Route path="/artwork-gallery-browse" element={<ArtworkGalleryBrowse />} />
        <Route path="/marketplace-homepage" element={<MarketplaceHomepage />} />
        <Route path="/user-account-dashboard" element={<UserAccountDashboard />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;

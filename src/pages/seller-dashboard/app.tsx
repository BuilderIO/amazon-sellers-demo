// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: MIT-0
import React, { useState } from 'react';
import AppLayout from '@cloudscape-design/components/app-layout';
import ContentLayout from '@cloudscape-design/components/content-layout';
import SpaceBetween from '@cloudscape-design/components/space-between';
import { WorkspaceTabs } from './components/workspace-tabs';
import { ActionBar } from './components/action-bar';
import { SalesSection } from './components/sales-section';
import { OrdersNewsSection } from './components/orders-news-section';
import { ForumsAdvertisingSection } from './components/forums-advertising-section';
import { ProductsPage } from './components/products-page';
import { InventoryPage } from './components/inventory-page';
import { Navbar } from './components/navbar';

export function App() {
  const [activeWorkspace, setActiveWorkspace] = useState('my-business');

  const renderWorkspaceContent = () => {
    switch (activeWorkspace) {
      case 'products':
        return <ProductsPage />;
      case 'inventory':
        return <InventoryPage />;
      case 'my-business':
      default:
        return (
          <>
            <ActionBar />
            <SpaceBetween size="l">
              <SalesSection />
              <OrdersNewsSection />
              <ForumsAdvertisingSection />
            </SpaceBetween>
          </>
        );
    }
  };

  return (
    <AppLayout
      navigationHide
      toolsHide
      headerSelector="#header"
      content={
        <div className="seller-dashboard">
          <Navbar />
          <WorkspaceTabs activeWorkspace={activeWorkspace} onWorkspaceChange={setActiveWorkspace} />
          <div className="main-content">
            <ContentLayout disableOverlap>{renderWorkspaceContent()}</ContentLayout>
          </div>
        </div>
      }
    />
  );
}

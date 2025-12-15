// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: MIT-0
import React, { useState } from 'react';
import AppLayout from '@cloudscape-design/components/app-layout';
import ContentLayout from '@cloudscape-design/components/content-layout';
import SpaceBetween from '@cloudscape-design/components/space-between';
import { WorkspaceTabs } from './components/workspace-tabs';
import { Navbar } from './components/navbar';
import { ActionBar } from './components/action-bar';
import { SalesSection } from './components/sales-section';
import { OrdersNewsSection } from './components/orders-news-section';
import { ForumsAdvertisingSection } from './components/forums-advertising-section';

export function App() {
  const [activeWorkspace, setActiveWorkspace] = useState('my-business');

  const renderWorkspaceContent = () => {
    const emptyPage = <div style={{ minHeight: '80vh' }} />;
    switch (activeWorkspace) {
      case 'products':
        return emptyPage;
      case 'inventory':
        return emptyPage;
      case 'orders':
        return emptyPage;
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

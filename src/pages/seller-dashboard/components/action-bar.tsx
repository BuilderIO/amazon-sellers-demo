// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: MIT-0
import React from 'react';
import Button from '@cloudscape-design/components/button';
import ButtonDropdown from '@cloudscape-design/components/button-dropdown';
import SpaceBetween from '@cloudscape-design/components/space-between';
import Icon from '@cloudscape-design/components/icon';

export function ActionBar() {
  return (
    <div className="action-bar">
      <div className="primary-actions">
        <SpaceBetween direction="horizontal" size="xs">
          <ButtonDropdown
            items={[
              { text: 'Add a product', id: 'add' },
              { text: 'Upload products', id: 'upload' },
              { text: 'Import from file', id: 'import' },
            ]}
          >
            Manage products
          </ButtonDropdown>
          <Button>Create products</Button>
          <Button>Create shipment to Amazon</Button>
          <Button>Create campaigns</Button>
        </SpaceBetween>
      </div>
      <div className="secondary-actions">
        <SpaceBetween direction="horizontal" size="xs">
          <Button iconName="settings">Customize</Button>
          <ButtonDropdown
            items={[
              { text: 'Sales reports', id: 'sales' },
              { text: 'Inventory reports', id: 'inventory' },
              { text: 'Order reports', id: 'orders' },
            ]}
          >
            <span>
              <Icon name="file" /> All reports
            </span>
          </ButtonDropdown>
        </SpaceBetween>
      </div>
    </div>
  );
}

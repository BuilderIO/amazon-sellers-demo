// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: MIT-0
import React from 'react';
import Icon from '@cloudscape-design/components/icon';

interface WorkspaceTabsProps {
  activeWorkspace: string;
  onWorkspaceChange: (workspace: string) => void;
}

const workspaces = [
  { id: 'my-business', title: 'My Business', label: "Today's Sales", value: '$16,410.11' },
  { id: 'products', title: 'Products', label: 'Active', value: '39', subValue: '/124' },
  {
    id: 'inventory',
    title: 'Inventory',
    label: 'Performance Index',
    value: '653',
    subValue: '/1000',
    indicator: { type: 'down', value: '6 pts' },
  },
  { id: 'orders', title: 'Orders', label: 'Open orders', value: '547' },
  { id: 'payments', title: 'Payments', label: 'Proceeds (5/30 - Today)', value: '$50,298.38' },
  { id: 'customers', title: 'Customers', label: 'Feedback rating', value: '4.9', subValue: '/5 stars' },
  { id: 'marketing', title: 'Marketing', label: 'Active coupons', value: '3' },
];

export function WorkspaceTabs({ activeWorkspace, onWorkspaceChange }: WorkspaceTabsProps) {
  const scrollContainer = React.useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollContainer.current) {
      scrollContainer.current.scrollBy({ left: -250, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainer.current) {
      scrollContainer.current.scrollBy({ left: 250, behavior: 'smooth' });
    }
  };

  return (
    <div className="workspace-tabs">
      <button className="scroll-button scroll-left" onClick={scrollLeft} aria-label="Scroll left">
        <Icon name="angle-left" size="big" />
      </button>
      <div className="tabs-container" ref={scrollContainer}>
        {workspaces.map(workspace => (
          <button
            key={workspace.id}
            className={`workspace-tab ${activeWorkspace === workspace.id ? 'active' : ''}`}
            onClick={() => onWorkspaceChange(workspace.id)}
          >
            <div className="tab-title">{workspace.title}</div>
            <div className="tab-kpi">
              <div className="kpi-label">{workspace.label}</div>
              <div className="kpi-value">
                <span className="primary-value">{workspace.value}</span>
                {workspace.subValue && <span className="sub-value">{workspace.subValue}</span>}
                {workspace.indicator && (
                  <div className="indicator">
                    <Icon name="arrow-left" size="small" variant="error" />
                    <span className="indicator-text">{workspace.indicator.value}</span>
                  </div>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>
      <button className="scroll-button scroll-right" onClick={scrollRight} aria-label="Scroll right">
        <Icon name="angle-right" size="big" />
      </button>
    </div>
  );
}

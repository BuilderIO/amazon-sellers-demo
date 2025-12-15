// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: MIT-0
import React, { useState } from 'react';
import Container from '@cloudscape-design/components/container';
import Header from '@cloudscape-design/components/header';
import ColumnLayout from '@cloudscape-design/components/column-layout';
import Select from '@cloudscape-design/components/select';
import Box from '@cloudscape-design/components/box';
import Link from '@cloudscape-design/components/link';
import SpaceBetween from '@cloudscape-design/components/space-between';
import Badge from '@cloudscape-design/components/badge';
import Icon from '@cloudscape-design/components/icon';

const newsItems = [
  {
    date: 'Jan 24, 2024',
    title: 'Webinars: Best Practices for Resellers and Sponsored Products',
  },
  {
    date: 'Jan 22, 2024',
    title: 'Save time by running simultaneous experiments on brand listing content',
  },
  {
    date: 'Jan 19, 2024',
    title: 'Make sure your third-party app is vetted by Amazon',
  },
];

export function OrdersNewsSection() {
  const [ordersPeriod, setOrdersPeriod] = useState({
    label: 'Last 90 days',
    value: '90',
  });

  return (
    <ColumnLayout columns={2}>
      <Container
        header={
          <Header
            variant="h2"
            actions={
              <Link variant="info" href="#">
                Manage orders
              </Link>
            }
          >
            Orders
          </Header>
        }
      >
        <SpaceBetween size="l">
          <Select
            selectedOption={ordersPeriod}
            onChange={({ detail }) => setOrdersPeriod(detail.selectedOption)}
            options={[
              { label: 'Last 30 days', value: '30' },
              { label: 'Last 90 days', value: '90' },
              { label: 'Last 180 days', value: '180' },
            ]}
          />

          <div>
            <Box variant="h3" padding={{ bottom: 's' }}>
              Seller fulfilled
            </Box>
            <ColumnLayout columns={2} variant="text-grid">
              <div>
                <Box variant="awsui-key-label">Pending</Box>
                <Box variant="h1" fontSize="heading-xl" fontWeight="bold" color="text-status-info">
                  41
                </Box>
              </div>
              <div>
                <Box variant="awsui-key-label">Unshipped</Box>
                <Box variant="h1" fontSize="heading-xl" fontWeight="bold" color="text-status-info">
                  1,203
                </Box>
              </div>
              <div>
                <Box variant="awsui-key-label">Cancelled</Box>
                <Box variant="h1" fontSize="heading-xl" fontWeight="bold">
                  2,459
                </Box>
              </div>
              <div>
                <Box variant="awsui-key-label">Shipped</Box>
                <Box variant="h1" fontSize="heading-xl" fontWeight="bold">
                  33,350
                </Box>
              </div>
            </ColumnLayout>
          </div>

          <div>
            <Box variant="h3" padding={{ bottom: 's' }}>
              Amazon fulfilled
            </Box>
            <ColumnLayout columns={2} variant="text-grid">
              <div>
                <Box variant="awsui-key-label">Pending</Box>
                <Box variant="h1" fontSize="heading-xl" fontWeight="bold" color="text-status-info">
                  47,298
                </Box>
              </div>
              <div>
                <Box variant="awsui-key-label">Total</Box>
                <Box variant="h1" fontSize="heading-xl" fontWeight="bold" color="text-status-info">
                  5,129,394
                </Box>
              </div>
              <div>
                <Box variant="awsui-key-label">Cancelled</Box>
                <Box variant="h1" fontSize="heading-xl" fontWeight="bold">
                  202,349
                </Box>
              </div>
            </ColumnLayout>
          </div>
        </SpaceBetween>
      </Container>

      <Container
        header={
          <Header
            variant="h2"
            actions={
              <Link variant="info" href="#">
                View
              </Link>
            }
          >
            News
          </Header>
        }
      >
        <SpaceBetween size="m">
          {newsItems.map((item, index) => (
            <div key={index} className="news-item">
              <Badge color="grey">{item.date}</Badge>
              <Link href="#" fontSize="body-m">
                {item.title}
              </Link>
              <Icon name="angle-right" />
            </div>
          ))}
        </SpaceBetween>
      </Container>
    </ColumnLayout>
  );
}

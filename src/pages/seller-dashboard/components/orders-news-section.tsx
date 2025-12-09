// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: MIT-0
import React, { useState } from 'react';
import Container from '@cloudscape-design/components/container';
import Header from '@cloudscape-design/components/header';
import SpaceBetween from '@cloudscape-design/components/space-between';
import Grid from '@cloudscape-design/components/grid';
import Box from '@cloudscape-design/components/box';
import Select from '@cloudscape-design/components/select';
import FormField from '@cloudscape-design/components/form-field';
import Link from '@cloudscape-design/components/link';
import ColumnLayout from '@cloudscape-design/components/column-layout';
import Icon from '@cloudscape-design/components/icon';

export function OrdersNewsSection() {
  const [selectedPeriod, setSelectedPeriod] = useState({ label: 'Last 90 days', value: '90d' });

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

  return (
    <Grid gridDefinition={[{ colspan: 6 }, { colspan: 6 }]}>
      <Container
        header={
          <Header
            variant="h2"
            actions={
              <Link href="#" variant="primary">
                Manage orders
              </Link>
            }
          >
            Orders
          </Header>
        }
      >
        <SpaceBetween size="m">
          <FormField>
            <Select
              selectedOption={selectedPeriod}
              onChange={({ detail }) => setSelectedPeriod(detail.selectedOption)}
              options={[
                { label: 'Last 90 days', value: '90d' },
                { label: 'Last 30 days', value: '30d' },
                { label: 'Last 7 days', value: '7d' },
              ]}
            />
          </FormField>

          <div>
            <Box variant="h3" padding={{ bottom: 's' }}>
              Seller fulfilled
            </Box>
            <ColumnLayout columns={2} variant="text-grid">
              <div>
                <Box variant="awsui-key-label">Pending</Box>
                <Box variant="h2" fontSize="heading-l">
                  41
                </Box>
              </div>
              <div>
                <Box variant="awsui-key-label">Unshipped</Box>
                <Box variant="h2" fontSize="heading-l">
                  1,203
                </Box>
              </div>
              <div>
                <Box variant="awsui-key-label">Cancelled</Box>
                <Box variant="h2" fontSize="heading-l">
                  2,459
                </Box>
              </div>
              <div>
                <Box variant="awsui-key-label">Shipped</Box>
                <Box variant="h2" fontSize="heading-l">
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
                <Box variant="h2" fontSize="heading-l">
                  47,298
                </Box>
              </div>
              <div>
                <Box variant="awsui-key-label">Total</Box>
                <Box variant="h2" fontSize="heading-l">
                  5,129,394
                </Box>
              </div>
              <div>
                <Box variant="awsui-key-label">Cancelled</Box>
                <Box variant="h2" fontSize="heading-l">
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
              <Link href="#" variant="primary">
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
              <Box variant="small" color="text-body-secondary">
                {item.date}
              </Box>
              <Link href="#" fontSize="body-m">
                {item.title}
              </Link>
              <Icon name="angle-right" />
            </div>
          ))}
        </SpaceBetween>
      </Container>
    </Grid>
  );
}

// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: MIT-0
import React, { useState } from 'react';
import Container from '@cloudscape-design/components/container';
import Header from '@cloudscape-design/components/header';
import SpaceBetween from '@cloudscape-design/components/space-between';
import Grid from '@cloudscape-design/components/grid';
import Box from '@cloudscape-design/components/box';
import Link from '@cloudscape-design/components/link';
import BarChart from '@cloudscape-design/components/bar-chart';
import LineChart from '@cloudscape-design/components/line-chart';
import ColumnLayout from '@cloudscape-design/components/column-layout';
import Cards from '@cloudscape-design/components/cards';
import Button from '@cloudscape-design/components/button';
import ButtonDropdown from '@cloudscape-design/components/button-dropdown';
import Table from '@cloudscape-design/components/table';
import TextFilter from '@cloudscape-design/components/text-filter';
import Pagination from '@cloudscape-design/components/pagination';
import PropertyFilter from '@cloudscape-design/components/property-filter';

const listingsStatusData = [
  { x: 'Active', y: 544, color: '#0073bb' },
  { x: 'Improve listing quality', y: 23, color: '#0073bb' },
  { x: 'Active listings', y: 150, color: '#0073bb' },
  { x: 'Search suppressed', y: 121, color: '#0073bb' },
  { x: 'Inactive', y: 600, color: '#d13212' },
  { x: 'Approval required', y: 23, color: '#d13212' },
  { x: 'Blocked', y: 33, color: '#d13212' },
  { x: 'Detail page removed', y: 3, color: '#d13212' },
  { x: 'Paused', y: 1, color: '#545b64' },
  { x: 'Pricing issue', y: 1, color: '#545b64' },
  { x: 'Start date in future', y: 1, color: '#545b64' },
  { x: 'Other issues', y: 1, color: '#545b64' },
  { x: 'Out of stock', y: 143, color: '#d13212' },
  { x: 'Closed', y: 22, color: '#545b64' },
  { x: 'Incomplete', y: 311, color: '#545b64' },
];

const conversionRateData = [
  { x: new Date('2025-01-24'), y: 10 },
  { x: new Date('2025-01-29'), y: 11 },
  { x: new Date('2025-02-12'), y: 9 },
  { x: new Date('2025-02-26'), y: 13 },
  { x: new Date('2025-03-08'), y: 10 },
  { x: new Date('2025-03-23'), y: 8 },
  { x: new Date('2025-04-09'), y: 11 },
];

const topProducts = [
  {
    id: '1',
    image: 'https://api.builder.io/api/v1/image/assets/TEMP/e7cd179bb6e92d84986427da3527833cf5676891?width=120',
    title: 'All seasons canvas apron, Unisex, Brown only, up to two three....',
    asin: 'ASIN00234998',
    sales: '$102,257.65',
    unitsOrdered: 567,
    pageViews: 1234,
    conversionRate: '80.2%',
  },
  {
    id: '2',
    image: 'https://api.builder.io/api/v1/image/assets/TEMP/734e0a96f0cf024f4de674c6ef23045dd9ced342?width=120',
    title: 'Microfiber Cleaning Cloths-8PK, Softer Highly Absorbant, up to...',
    asin: 'ASIN00234997',
    sales: '$92,257.65',
    unitsOrdered: 567,
    pageViews: 1234,
    conversionRate: '79.2%',
  },
  {
    id: '3',
    image: 'https://api.builder.io/api/v1/image/assets/TEMP/01076fef719e6461ee2fb699cbed7e74131d8779?width=108',
    title: 'Antique copper kettle, 20L',
    asin: 'ASIN00234996',
    sales: '$82,257.65',
    unitsOrdered: 567,
    pageViews: 1234,
    conversionRate: '75.2%',
  },
];

const bottomProducts = [
  {
    id: '4',
    image: 'https://api.builder.io/api/v1/image/assets/TEMP/ad33659c33381eac40061641b81f19d65a13ad9f?width=92',
    title: 'Unisex Apron Cute Cat Cartoon Apron for Women Men Working...',
    asin: 'ASIN00234998',
    sales: '$257.65',
    unitsOrdered: 5,
    pageViews: 1234,
    conversionRate: '80.2%',
  },
  {
    id: '5',
    image: 'https://api.builder.io/api/v1/image/assets/TEMP/ad33659c33381eac40061641b81f19d65a13ad9f?width=96',
    title: 'Maison d\'Hermine Apron 100% Cotton 27.50"x31.50" 1 Piece...',
    asin: 'ASIN00234998',
    sales: '$457.65',
    unitsOrdered: 10,
    pageViews: 1234,
    conversionRate: '80.2%',
  },
  {
    id: '6',
    image: 'https://api.builder.io/api/v1/image/assets/TEMP/ad33659c33381eac40061641b81f19d65a13ad9f?width=116',
    title: 'Sinland Kids Apron with Pocket 2 Pack Children Chef Apron for...',
    asin: 'ASIN00234998',
    sales: '$657.65',
    unitsOrdered: 15,
    pageViews: 1234,
    conversionRate: '80.2%',
  },
];

export function ProductsPage() {
  const [filteringText, setFilteringText] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);

  return (
    <div className="products-page">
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
            <Button>Create variations</Button>
          </SpaceBetween>
        </div>
        <div className="secondary-actions">
          <SpaceBetween direction="horizontal" size="xs">
            <Button iconName="settings">Customize</Button>
            <Button>Product reports</Button>
          </SpaceBetween>
        </div>
      </div>

      <SpaceBetween size="l">
        <Grid gridDefinition={[{ colspan: 6 }, { colspan: 6 }]}>
          <Container
            header={
              <Header
                variant="h2"
                actions={
                  <Link href="#" variant="primary">
                    Manage products
                  </Link>
                }
              >
                Listings Status
              </Header>
            }
          >
            <BarChart
              series={[
                {
                  title: 'Products',
                  type: 'bar',
                  data: listingsStatusData,
                },
              ]}
              xScaleType="categorical"
              yTitle="Count"
              height={300}
              hideFilter
              hideLegend
              horizontalBars
              stackedBars={false}
              xDomain={[
                'Active',
                'Improve listing quality',
                'Active listings',
                'Search suppressed',
                'Inactive',
                'Approval required',
                'Blocked',
                'Detail page removed',
                'Paused',
                'Pricing issue',
                'Start date in future',
                'Other issues',
                'Out of stock',
                'Closed',
                'Incomplete',
              ]}
              empty={
                <Box textAlign="center" color="inherit">
                  <b>No data available</b>
                </Box>
              }
            />
          </Container>

          <Container
            header={
              <Header
                variant="h2"
                info={<Link variant="info">Info</Link>}
                actions={
                  <Link href="#" variant="primary">
                    View
                  </Link>
                }
              >
                Conversion Rate
              </Header>
            }
          >
            <SpaceBetween size="m">
              <Box variant="small" color="text-body-secondary">
                Updated: Mar 12, 2025
              </Box>
              <Grid gridDefinition={[{ colspan: 4 }, { colspan: 4 }, { colspan: 4 }]}>
                <Box>
                  <Box variant="awsui-key-label">Sales</Box>
                  <Box variant="h2" fontSize="heading-xl">
                    $1,082.98
                  </Box>
                </Box>
                <Box>
                  <Box variant="awsui-key-label">Page views</Box>
                  <Box variant="h2" fontSize="heading-xl">
                    1004
                  </Box>
                </Box>
                <Box>
                  <Box variant="awsui-key-label">Average sales / Order item</Box>
                  <Box variant="h2" fontSize="heading-xl">
                    $21.03
                  </Box>
                </Box>
              </Grid>
              <div>
                <Box variant="awsui-key-label" padding={{ bottom: 's' }}>
                  Conversion rate: 20%
                </Box>
                <LineChart
                  series={[
                    {
                      title: 'Conversion rate',
                      type: 'line',
                      data: conversionRateData,
                    },
                  ]}
                  xScaleType="time"
                  yTitle="Percentage"
                  height={200}
                  hideFilter
                  hideLegend
                  empty={
                    <Box textAlign="center" color="inherit">
                      <b>No data available</b>
                    </Box>
                  }
                />
              </div>
            </SpaceBetween>
          </Container>
        </Grid>

        <Container
          header={
            <Header
              variant="h2"
              description="May 11, 2025 - Jun 11, 2025"
              actions={
                <Link href="#" variant="primary">
                  Manage performance
                </Link>
              }
            >
              Product Performance
            </Header>
          }
        >
          <SpaceBetween size="l">
            <div>
              <Box variant="h3" padding={{ bottom: 's' }}>
                Top 3 by sales
              </Box>
              <Cards
                cardDefinition={{
                  header: item => (
                    <Link href="#" fontSize="body-m">
                      {item.title}
                    </Link>
                  ),
                  sections: [
                    {
                      id: 'image',
                      content: item => (
                        <img
                          src={item.image}
                          alt={item.title}
                          style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover' }}
                        />
                      ),
                    },
                    {
                      id: 'details',
                      content: item => (
                        <ColumnLayout columns={1} variant="text-grid">
                          <div>
                            <Box variant="small" color="text-body-secondary">
                              ASIN:{' '}
                              <Box variant="span" color="text-body-default">
                                {item.asin}
                              </Box>
                            </Box>
                          </div>
                          <div>
                            <Box variant="small" color="text-body-secondary">
                              Sales:{' '}
                              <Box variant="span" color="text-body-default">
                                {item.sales}
                              </Box>
                            </Box>
                          </div>
                          <div>
                            <Box variant="small" color="text-body-secondary">
                              Units ordered:{' '}
                              <Box variant="span" color="text-body-default">
                                {item.unitsOrdered}
                              </Box>
                            </Box>
                          </div>
                          <div>
                            <Box variant="small" color="text-body-secondary">
                              Page views:{' '}
                              <Box variant="span" color="text-body-default">
                                {item.pageViews}
                              </Box>
                            </Box>
                          </div>
                          <div>
                            <Box variant="small" color="text-body-secondary">
                              Conversion rate:{' '}
                              <Box variant="span" color="text-body-default">
                                {item.conversionRate}
                              </Box>
                            </Box>
                          </div>
                        </ColumnLayout>
                      ),
                    },
                  ],
                }}
                cardsPerRow={[{ cards: 1 }, { minWidth: 500, cards: 3 }]}
                items={topProducts}
                loadingText="Loading products"
                trackBy="id"
              />
            </div>

            <div>
              <Box variant="h3" padding={{ bottom: 's' }}>
                Bottom 3
              </Box>
              <Cards
                cardDefinition={{
                  header: item => (
                    <Link href="#" fontSize="body-m">
                      {item.title}
                    </Link>
                  ),
                  sections: [
                    {
                      id: 'image',
                      content: item => (
                        <img
                          src={item.image}
                          alt={item.title}
                          style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover' }}
                        />
                      ),
                    },
                    {
                      id: 'details',
                      content: item => (
                        <ColumnLayout columns={1} variant="text-grid">
                          <div>
                            <Box variant="small" color="text-body-secondary">
                              ASIN:{' '}
                              <Box variant="span" color="text-body-default">
                                {item.asin}
                              </Box>
                            </Box>
                          </div>
                          <div>
                            <Box variant="small" color="text-body-secondary">
                              Sales:{' '}
                              <Box variant="span" color="text-body-default">
                                {item.sales}
                              </Box>
                            </Box>
                          </div>
                          <div>
                            <Box variant="small" color="text-body-secondary">
                              Units ordered:{' '}
                              <Box variant="span" color="text-body-default">
                                {item.unitsOrdered}
                              </Box>
                            </Box>
                          </div>
                          <div>
                            <Box variant="small" color="text-body-secondary">
                              Page views:{' '}
                              <Box variant="span" color="text-body-default">
                                {item.pageViews}
                              </Box>
                            </Box>
                          </div>
                          <div>
                            <Box variant="small" color="text-body-secondary">
                              Conversion rate:{' '}
                              <Box variant="span" color="text-body-default">
                                {item.conversionRate}
                              </Box>
                            </Box>
                          </div>
                        </ColumnLayout>
                      ),
                    },
                  ],
                }}
                cardsPerRow={[{ cards: 1 }, { minWidth: 500, cards: 3 }]}
                items={bottomProducts}
                loadingText="Loading products"
                trackBy="id"
              />
            </div>
          </SpaceBetween>
        </Container>
      </SpaceBetween>
    </div>
  );
}

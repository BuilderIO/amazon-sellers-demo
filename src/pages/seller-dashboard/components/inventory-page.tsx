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
import Button from '@cloudscape-design/components/button';
import ButtonDropdown from '@cloudscape-design/components/button-dropdown';
import Alert from '@cloudscape-design/components/alert';
import Icon from '@cloudscape-design/components/icon';
import ColumnLayout from '@cloudscape-design/components/column-layout';

const agedInventoryData = [
  { x: '0-180 days', y: 1823303 },
  { x: '181-270', y: 71000 },
  { x: '271-365', y: 3822 },
  { x: '365+', y: 1012 },
];

export function InventoryPage() {
  return (
    <div className="inventory-page">
      <div className="action-bar">
        <div className="primary-actions">
          <SpaceBetween direction="horizontal" size="xs">
            <ButtonDropdown
              items={[
                { text: 'View FBA inventory', id: 'view' },
                { text: 'Restock inventory', id: 'restock' },
                { text: 'Manage inventory health', id: 'health' },
              ]}
            >
              Manage FBA inventory
            </ButtonDropdown>
            <Button>Create shipment to Amazon</Button>
            <Button>Send to AWD</Button>
            <Button>Fix stranded inventory</Button>
          </SpaceBetween>
        </div>
        <div className="secondary-actions">
          <SpaceBetween direction="horizontal" size="xs">
            <Button iconName="settings">Customize</Button>
            <Button>Inventory reports</Button>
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
                    View inventory performance
                  </Link>
                }
              >
                Inventory Performance
              </Header>
            }
          >
            <SpaceBetween size="m">
              <Box variant="small" color="text-body-secondary">
                As of week 47 2021 (updated weekly)
              </Box>
              <div>
                <Box variant="h1" fontSize="display-l">
                  653
                  <Box variant="span" fontSize="heading-m" color="text-body-secondary">
                    /1000
                  </Box>
                  <Box variant="span" fontSize="body-m" color="text-status-error" margin={{ left: 's' }}>
                    <Icon name="arrow-down" variant="error" /> 6 pts in last week
                  </Box>
                </Box>
              </div>

              <div>
                <Box variant="h3" padding={{ bottom: 's' }}>
                  Top influencing factors
                </Box>
                <SpaceBetween size="s">
                  <div className="factor-item">
                    <Icon name="status-positive" variant="success" />
                    <Box variant="span" color="text-body-secondary">
                      Excess inventory: 4.37%{' '}
                    </Box>
                    <Icon name="status-info" />
                    <br />
                    <Box variant="small" color="text-body-secondary" margin={{ left: 'xl' }}>
                      Reduce 8 SKUs | 3,893 units
                    </Box>
                  </div>
                  <div className="factor-item">
                    <Icon name="status-negative" variant="error" />
                    <Box variant="span" color="text-body-secondary">
                      Sell-through: 1.14{' '}
                    </Box>
                    <Icon name="status-info" />
                    <br />
                    <Box variant="small" color="text-body-secondary" margin={{ left: 'xl' }}>
                      Increase sales
                    </Box>
                  </div>
                  <div className="factor-item">
                    <Icon name="status-positive" variant="success" />
                    <Box variant="span" color="text-body-secondary">
                      In-stock rate: 99.86%{' '}
                    </Box>
                    <Icon name="status-info" />
                    <br />
                    <Box variant="small" color="text-body-secondary" margin={{ left: 'xl' }}>
                      Restock 309 SKUs
                    </Box>
                  </div>
                  <div className="factor-item">
                    <Icon name="status-negative" variant="error" />
                    <Box variant="span" color="text-body-secondary">
                      Stranded inventory: 5.24%{' '}
                    </Box>
                    <Icon name="status-info" />
                    <br />
                    <Box variant="small" color="text-body-secondary" margin={{ left: 'xl' }}>
                      Fix 2 SKUs | 1,999 units
                    </Box>
                  </div>
                </SpaceBetween>
              </div>
            </SpaceBetween>
          </Container>

          <Container
            header={
              <Header
                variant="h2"
                actions={
                  <Link href="#" variant="primary">
                    Manage shipments
                  </Link>
                }
              >
                Shipments
              </Header>
            }
          >
            <SpaceBetween size="m">
              <Box variant="small" color="text-body-secondary">
                Data from past 30 days
              </Box>
              <Grid gridDefinition={[{ colspan: 6 }, { colspan: 6 }]}>
                <div>
                  <Box variant="h3" padding={{ bottom: 's' }}>
                    Problems
                  </Box>
                  <ColumnLayout columns={1} variant="text-grid">
                    <div>
                      <Box variant="awsui-key-label">Outstanding shipment problems</Box>
                      <Box variant="h2" fontSize="heading-xl">
                        <Icon name="caret-up-filled" variant="error" /> 1,192
                      </Box>
                    </div>
                  </ColumnLayout>
                </div>
                <div>
                  <Box variant="awsui-key-label" padding={{ bottom: 's' }}>
                    Missing tracking IDs
                  </Box>
                  <Box variant="h2" fontSize="heading-xl">
                    <Icon name="caret-up-filled" variant="warning" /> 10
                  </Box>
                </div>
              </Grid>

              <div>
                <Box variant="h3" padding={{ bottom: 's' }}>
                  Status
                </Box>
                <Grid gridDefinition={[{ colspan: 3 }, { colspan: 3 }, { colspan: 3 }, { colspan: 3 }]}>
                  <div>
                    <Box variant="awsui-key-label">Working</Box>
                    <Box variant="h2" fontSize="heading-l">
                      1,624
                    </Box>
                  </div>
                  <div>
                    <Box variant="awsui-key-label">In-transit</Box>
                    <Box variant="h2" fontSize="heading-l">
                      3,275
                    </Box>
                  </div>
                  <div>
                    <Box variant="awsui-key-label">At fulfillment center</Box>
                    <Box variant="h2" fontSize="heading-l">
                      5,199
                    </Box>
                  </div>
                  <div>
                    <Box variant="awsui-key-label">Closed</Box>
                    <Box variant="h2" fontSize="heading-l">
                      64,729
                    </Box>
                  </div>
                </Grid>
              </div>
            </SpaceBetween>
          </Container>
        </Grid>

        <Grid gridDefinition={[{ colspan: 6 }, { colspan: 6 }]}>
          <Container
            header={
              <Header
                variant="h2"
                actions={
                  <Link href="#" variant="primary">
                    Reduce aged inventory surcharge
                  </Link>
                }
              >
                Aged Inventory
              </Header>
            }
          >
            <SpaceBetween size="m">
              <Box variant="small" color="text-body-secondary">
                Updated: 24 hours ago
              </Box>
              <Alert type="warning" header="Aged inventory surcharge of $3,611.74 in effect on Sep 15">
                for units that are 180+ days old.
              </Alert>
              <BarChart
                series={[
                  {
                    title: 'Units',
                    type: 'bar',
                    data: agedInventoryData,
                  },
                ]}
                xScaleType="categorical"
                yTitle="Units"
                height={300}
                hideFilter
                hideLegend
                empty={
                  <Box textAlign="center" color="inherit">
                    <b>No data available</b>
                  </Box>
                }
              />
            </SpaceBetween>
          </Container>

          <Container
            header={
              <Header
                variant="h2"
                actions={
                  <Link href="#" variant="primary">
                    Understand storage utilization
                  </Link>
                }
              >
                Storage Utilization Ratio
              </Header>
            }
          >
            <SpaceBetween size="m">
              <Box variant="small" color="text-body-secondary">
                Updated: 2 days ago (for past 13 weeks)
              </Box>
              <div className="storage-tabs">
                <Button variant="inline-link">Standard-size</Button>
                <Button variant="inline-link">Oversize</Button>
              </div>
              <div>
                <Box variant="awsui-key-label" padding={{ bottom: 's' }}>
                  Storage utilization ration:{' '}
                  <Box variant="span" fontSize="heading-l">
                    10.2
                  </Box>{' '}
                  weeks
                </Box>
                <div className="storage-bar">
                  <div
                    style={{
                      height: '20px',
                      background: 'linear-gradient(to right, #037f0c 0%, #037f0c 30%, #f89256 30%, #f89256 70%, #d13212 70%, #d13212 100%)',
                      borderRadius: '4px',
                      marginBottom: '8px',
                    }}
                  ></div>
                </div>
              </div>
              <Grid gridDefinition={[{ colspan: 6 }, { colspan: 6 }]}>
                <div>
                  <Box variant="awsui-key-label">Average daily inventory volume</Box>
                  <Icon name="status-info" />
                  <Box variant="h2" fontSize="heading-l">
                    111,417.42 cubic feet
                  </Box>
                </div>
                <div>
                  <Box variant="awsui-key-label">Average daily shipped volume</Box>
                  <Icon name="status-info" />
                  <Box variant="h2" fontSize="heading-l">
                    1,563.92 cubic feet
                  </Box>
                </div>
              </Grid>

              <div>
                <Box variant="h3" padding={{ bottom: 's' }}>
                  Storage utilization ratio
                </Box>
                <ColumnLayout columns={2} variant="text-grid" borders="vertical">
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <div style={{ width: '12px', height: '12px', background: '#037f0c', borderRadius: '2px' }}></div>
                      <Box variant="small">Below 26 weeks</Box>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <div style={{ width: '12px', height: '12px', background: '#f89256', borderRadius: '2px' }}></div>
                      <Box variant="small">26 - 39 weeks</Box>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ width: '12px', height: '12px', background: '#d13212', borderRadius: '2px' }}></div>
                      <Box variant="small">Above 39 weeks</Box>
                    </div>
                  </div>
                  <div>
                    <Box variant="awsui-key-label">Storage utilization surcharge</Box>
                    <Box variant="small" padding={{ top: 'xs' }}>
                      No change
                    </Box>
                    <Box variant="small" padding={{ top: 'xs' }}>
                      $0.69 per cubic foot
                    </Box>
                    <Box variant="small" padding={{ top: 'xs' }}>
                      $0.94 per cubic foot
                    </Box>
                  </div>
                </ColumnLayout>
              </div>

              <Box variant="small" color="text-body-secondary">
                If your storage utilization ratio is above 26 weeks on the last day of the month, your inventory during
                that month will incur storage utilization surcharge.
              </Box>
            </SpaceBetween>
          </Container>
        </Grid>
      </SpaceBetween>
    </div>
  );
}

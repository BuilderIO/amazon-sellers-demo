// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: MIT-0
import React, { useState } from 'react';
import Container from '@cloudscape-design/components/container';
import Header from '@cloudscape-design/components/header';
import SpaceBetween from '@cloudscape-design/components/space-between';
import Grid from '@cloudscape-design/components/grid';
import Box from '@cloudscape-design/components/box';
import Link from '@cloudscape-design/components/link';
import ColumnLayout from '@cloudscape-design/components/column-layout';
import Select from '@cloudscape-design/components/select';
import FormField from '@cloudscape-design/components/form-field';
import Icon from '@cloudscape-design/components/icon';

export function ForumsAdvertisingSection() {
  const [selectedPeriod, setSelectedPeriod] = useState({ label: 'Today so far', value: 'today' });

  return (
    <Grid gridDefinition={[{ colspan: 6 }, { colspan: 6 }]}>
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
            Seller Forums
          </Header>
        }
      >
        <Box padding={{ vertical: 'xl' }} textAlign="center" color="text-body-secondary">
          <Box variant="p">No recent activity</Box>
        </Box>
      </Container>

      <Container
        header={
          <Header
            variant="h2"
            actions={
              <Link href="#" variant="primary" external>
                Manage advertising <Icon name="external" />
              </Link>
            }
          >
            Advertising
          </Header>
        }
      >
        <SpaceBetween size="l">
          <FormField>
            <Select
              selectedOption={selectedPeriod}
              onChange={({ detail }) => setSelectedPeriod(detail.selectedOption)}
              options={[
                { label: 'Today so far', value: 'today' },
                { label: 'Last 7 days', value: '7d' },
                { label: 'Last 30 days', value: '30d' },
              ]}
            />
          </FormField>

          <div>
            <Box variant="h3" padding={{ bottom: 's' }}>
              Sponsored Products sales
            </Box>
            <ColumnLayout columns={2} variant="text-grid" borders="vertical">
              <div>
                <Box variant="awsui-key-label">Attributed sales</Box>
                <Box variant="h2" fontSize="heading-l">
                  $90,344.18
                </Box>
              </div>
              <div>
                <Box variant="awsui-key-label">Spend</Box>
                <Box variant="h2" fontSize="heading-l">
                  $25,812.62
                </Box>
              </div>
              <div>
                <Box variant="awsui-key-label">Cost per click</Box>
                <Box variant="h2" fontSize="heading-l">
                  $1.80
                </Box>
              </div>
              <div>
                <Box variant="awsui-key-label">ROAS</Box>
                <Box variant="h2" fontSize="heading-l">
                  3.50
                </Box>
              </div>
            </ColumnLayout>
          </div>

          <div>
            <Box variant="h3" padding={{ bottom: 's' }}>
              Sponsored Products impressions
            </Box>
            <ColumnLayout columns={3} variant="text-grid" borders="vertical">
              <div>
                <Box variant="awsui-key-label">Total impressions</Box>
                <Box variant="h2" fontSize="heading-l">
                  1,200,000
                </Box>
              </div>
              <div>
                <Box variant="awsui-key-label">Total clicks</Box>
                <Box variant="h2" fontSize="heading-l">
                  14,340
                </Box>
              </div>
              <div>
                <Box variant="awsui-key-label">Click through rate</Box>
                <Box variant="h2" fontSize="heading-l">
                  1.20%
                </Box>
              </div>
            </ColumnLayout>
          </div>
        </SpaceBetween>
      </Container>
    </Grid>
  );
}

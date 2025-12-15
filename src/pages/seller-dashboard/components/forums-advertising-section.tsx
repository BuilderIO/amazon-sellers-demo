// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: MIT-0
import React from 'react';
import Container from '@cloudscape-design/components/container';
import Header from '@cloudscape-design/components/header';
import ColumnLayout from '@cloudscape-design/components/column-layout';
import Box from '@cloudscape-design/components/box';
import Link from '@cloudscape-design/components/link';
import SpaceBetween from '@cloudscape-design/components/space-between';
import KeyValuePairs from '@cloudscape-design/components/key-value-pairs';
import Select from '@cloudscape-design/components/select';
import Icon from '@cloudscape-design/components/icon';

export function ForumsAdvertisingSection() {
  const [adPeriod, setAdPeriod] = React.useState({
    label: 'Today so far',
    value: 'today',
  });

  return (
    <ColumnLayout columns={2}>
      <Container
        header={
          <Header
            variant="h2"
            actions={
              <Link variant="info" href="#" external>
                View
              </Link>
            }
          >
            Seller Forums
          </Header>
        }
      >
        <SpaceBetween size="m">
          <div className="news-item">
            <Link href="#" fontSize="body-m">
              Seller Fulfilled Prime Holiday 2024 Peak Preparation
            </Link>
            <Icon name="angle-right" />
          </div>
          <div className="news-item">
            <Link href="#" fontSize="body-m">
              Product Condition Issues on ASINs
            </Link>
            <Icon name="angle-right" />
          </div>
          <div className="news-item">
            <Link href="#" fontSize="body-m">
              Updated Dangerous Goods Identification Guide (DGIG)
            </Link>
            <Icon name="angle-right" />
          </div>
        </SpaceBetween>
      </Container>

      <Container
        header={
          <Header
            variant="h2"
            actions={
              <Link variant="info" href="#" external>
                Manage advertising <Icon name="external" />
              </Link>
            }
          >
            Advertising
          </Header>
        }
      >
        <SpaceBetween size="l">
          <Select
            selectedOption={adPeriod}
            onChange={({ detail }) => setAdPeriod(detail.selectedOption)}
            options={[
              { label: 'Today so far', value: 'today' },
              { label: 'Yesterday', value: 'yesterday' },
              { label: 'Last 7 days', value: '7' },
              { label: 'Last 30 days', value: '30' },
            ]}
            filteringType="auto"
          />

          <div>
            <Box variant="h3" padding={{ bottom: 's' }}>
              Sponsored Products sales
            </Box>
            <KeyValuePairs
              columns={2}
              items={[
                {
                  label: 'Attributed sales',
                  value: (
                    <Box variant="h2" fontSize="heading-xl">
                      $90,344.18
                    </Box>
                  ),
                },
                {
                  label: 'Spend',
                  value: (
                    <Box variant="h2" fontSize="heading-xl">
                      $25,812.62
                    </Box>
                  ),
                },
                {
                  label: 'Cost per click',
                  value: (
                    <Box variant="h2" fontSize="heading-xl">
                      $1.80
                    </Box>
                  ),
                },
                {
                  label: 'ROAS',
                  value: (
                    <Box variant="h2" fontSize="heading-xl">
                      3.50
                    </Box>
                  ),
                },
              ]}
            />
          </div>

          <Box variant="hr" />

          <div>
            <Box variant="h3" padding={{ bottom: 's' }}>
              Sponsored Products impressions
            </Box>
            <KeyValuePairs
              columns={3}
              items={[
                {
                  label: 'Total impressions',
                  value: (
                    <Box variant="h2" fontSize="heading-xl">
                      1,200,000
                    </Box>
                  ),
                },
                {
                  label: 'Total clicks',
                  value: (
                    <Box variant="h2" fontSize="heading-xl">
                      14,340
                    </Box>
                  ),
                },
                {
                  label: 'Click through rate',
                  value: (
                    <Box variant="h2" fontSize="heading-xl">
                      1.20%
                    </Box>
                  ),
                },
              ]}
            />
          </div>
        </SpaceBetween>
      </Container>
    </ColumnLayout>
  );
}

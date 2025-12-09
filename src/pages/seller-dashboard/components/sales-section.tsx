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
import Checkbox from '@cloudscape-design/components/checkbox';
import Link from '@cloudscape-design/components/link';
import AreaChart from '@cloudscape-design/components/area-chart';

export function SalesSection() {
  const [selectedPeriod, setSelectedPeriod] = useState({ label: 'Last 7 days', value: '7d' });
  const [compareDates, setCompareDates] = useState(true);

  const chartData = [
    { x: new Date('Jan 1'), y1: 70000000, y2: 65000000, y3: 50000000, y4: 50000000 },
    { x: new Date('Jan 2'), y1: 100000000, y2: 70000000, y3: 75000000, y4: 60000000 },
    { x: new Date('Jan 3'), y1: 140000000, y2: 90000000, y3: 100000000, y4: 70000000 },
    { x: new Date('Jan 4'), y1: 190000000, y2: 110000000, y3: 130000000, y4: 85000000 },
    { x: new Date('Jan 5'), y1: 230000000, y2: 125000000, y3: 160000000, y4: 95000000 },
    { x: new Date('Jan 6'), y1: 150000000, y2: 100000000, y3: 140000000, y4: 80000000 },
    { x: new Date('Jan 7'), y1: 100000000, y2: 85000000, y3: 120000000, y4: 75000000 },
    { x: new Date('Jan 8'), y1: 120000000, y2: 95000000, y3: 130000000, y4: 80000000 },
  ];

  const unitsChartData = [
    { x: new Date('Jan 1'), y1: 175000, y2: 160000, y3: 200000, y4: 140000 },
    { x: new Date('Jan 2'), y1: 200000, y2: 175000, y3: 225000, y4: 160000 },
    { x: new Date('Jan 3'), y1: 250000, y2: 200000, y3: 275000, y4: 180000 },
    { x: new Date('Jan 4'), y1: 220000, y2: 180000, y3: 240000, y4: 170000 },
    { x: new Date('Jan 5'), y1: 280000, y2: 230000, y3: 310000, y4: 200000 },
    { x: new Date('Jan 6'), y1: 350000, y2: 280000, y3: 380000, y4: 240000 },
    { x: new Date('Jan 7'), y1: 380000, y2: 310000, y3: 410000, y4: 260000 },
    { x: new Date('Jan 8'), y1: 420000, y2: 350000, y3: 450000, y4: 280000 },
  ];

  return (
    <Container
      header={
        <Header
          variant="h2"
          actions={
            <Link href="#" variant="primary">
              NEW Manage performance
            </Link>
          }
        >
          Sales
        </Header>
      }
    >
      <SpaceBetween size="l">
        <div className="sales-header">
          <Box variant="small" color="text-body-secondary">
            Updated: Aug 23, 2024
          </Box>
          <SpaceBetween direction="horizontal" size="m">
            <FormField>
              <Select
                selectedOption={selectedPeriod}
                onChange={({ detail }) => setSelectedPeriod(detail.selectedOption)}
                options={[
                  { label: 'Last 7 days', value: '7d' },
                  { label: 'Last 30 days', value: '30d' },
                  { label: 'Last 90 days', value: '90d' },
                ]}
              />
            </FormField>
            <Checkbox checked={compareDates} onChange={({ detail }) => setCompareDates(detail.checked)}>
              Compare dates
            </Checkbox>
          </SpaceBetween>
        </div>

        <Grid gridDefinition={[{ colspan: 6 }, { colspan: 6 }]}>
          <div>
            <Box variant="h3" padding={{ bottom: 's' }}>
              Ordered product sales
            </Box>
            <Box variant="h2" fontSize="display-l" padding={{ bottom: 's' }}>
              $233,114,299.98
            </Box>
            <div className="chart-container">
              <AreaChart
                series={[
                  { title: 'Last 7 days', type: 'area', data: chartData.map(d => ({ x: d.x, y: d.y1 })) },
                  { title: 'Same 7 days last week', type: 'area', data: chartData.map(d => ({ x: d.x, y: d.y2 })) },
                  { title: 'Same 7 days last month', type: 'area', data: chartData.map(d => ({ x: d.x, y: d.y3 })) },
                  { title: 'Same 7 days last year', type: 'area', data: chartData.map(d => ({ x: d.x, y: d.y4 })) },
                ]}
                xScaleType="categorical"
                yTitle="Product sales"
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
          </div>

          <div>
            <Box variant="h3" padding={{ bottom: 's' }}>
              Units ordered
            </Box>
            <Box variant="h2" fontSize="display-l" padding={{ bottom: 's' }}>
              500K
            </Box>
            <div className="chart-container">
              <AreaChart
                series={[
                  { title: 'Last 7 days', type: 'area', data: unitsChartData.map(d => ({ x: d.x, y: d.y1 })) },
                  {
                    title: 'Same 7 days last week',
                    type: 'area',
                    data: unitsChartData.map(d => ({ x: d.x, y: d.y2 })),
                  },
                  {
                    title: 'Same 7 days last month',
                    type: 'area',
                    data: unitsChartData.map(d => ({ x: d.x, y: d.y3 })),
                  },
                  {
                    title: 'Same 7 days last year',
                    type: 'area',
                    data: unitsChartData.map(d => ({ x: d.x, y: d.y4 })),
                  },
                ]}
                xScaleType="categorical"
                yTitle="Units ordered"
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
          </div>
        </Grid>

        <Grid gridDefinition={[{ colspan: 4 }, { colspan: 4 }, { colspan: 4 }]}>
          <Box>
            <Box variant="awsui-key-label">Average units / Order item</Box>
            <Box variant="h2" fontSize="display-l">
              1.182
            </Box>
          </Box>
          <Box>
            <Box variant="awsui-key-label">Average sales / Order item</Box>
            <Box variant="h2" fontSize="display-l">
              $36.29
            </Box>
          </Box>
          <Box>
            <Box variant="awsui-key-label">Featured offer percentage</Box>
            <Box variant="h2" fontSize="display-l">
              98%{' '}
              <Box variant="small" color="text-status-inactive" display="inline">
                (2 days ago)
              </Box>
            </Box>
          </Box>
        </Grid>
      </SpaceBetween>
    </Container>
  );
}

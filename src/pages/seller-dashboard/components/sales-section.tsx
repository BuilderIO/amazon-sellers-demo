// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: MIT-0
import React, { useState, useMemo } from 'react';
import Container from '@cloudscape-design/components/container';
import Header from '@cloudscape-design/components/header';
import LineChart from '@cloudscape-design/components/line-chart';
import Select from '@cloudscape-design/components/select';
import SpaceBetween from '@cloudscape-design/components/space-between';
import ColumnLayout from '@cloudscape-design/components/column-layout';
import Box from '@cloudscape-design/components/box';
import Link from '@cloudscape-design/components/link';
import Checkbox from '@cloudscape-design/components/checkbox';

const generateDateRange = (days: number) => {
  const dates = [];
  const today = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    dates.push(date);
  }
  return dates;
};

const generateSalesData = (dates: Date[]) => {
  return dates.map(date => ({
    x: date,
    y: Math.floor(Math.random() * 100000) + 50000,
  }));
};

const generateUnitsData = (dates: Date[]) => {
  return dates.map(date => ({
    x: date,
    y: Math.floor(Math.random() * 200) + 100,
  }));
};

export function SalesSection() {
  const [selectedPeriod, setSelectedPeriod] = useState({
    label: 'Last 7 days',
    value: '7',
  });
  const [compareDates, setCompareDates] = useState(false);

  const dates = useMemo(() => {
    return generateDateRange(parseInt(selectedPeriod.value));
  }, [selectedPeriod]);

  const salesSeries = useMemo(() => {
    const series = [
      {
        title: 'Last 7 days',
        type: 'line' as const,
        data: generateSalesData(dates),
        valueFormatter: (value: number) => `$${value.toLocaleString()}`,
      },
    ];

    if (compareDates) {
      series.push(
        {
          title: 'Same 7 days last week',
          type: 'line' as const,
          data: generateSalesData(dates),
          valueFormatter: (value: number) => `$${value.toLocaleString()}`,
        },
        {
          title: 'Same 7 days last month',
          type: 'line' as const,
          data: generateSalesData(dates),
          valueFormatter: (value: number) => `$${value.toLocaleString()}`,
        },
        {
          title: 'Same 7 days last year',
          type: 'line' as const,
          data: generateSalesData(dates),
          valueFormatter: (value: number) => `$${value.toLocaleString()}`,
        },
      );
    }

    return series;
  }, [dates, compareDates]);

  const unitsSeries = useMemo(() => {
    const series = [
      {
        title: 'Last 7 days',
        type: 'line' as const,
        data: generateUnitsData(dates),
        valueFormatter: (value: number) => value.toFixed(0),
      },
    ];

    if (compareDates) {
      series.push(
        {
          title: 'Same 7 days last week',
          type: 'line' as const,
          data: generateUnitsData(dates),
          valueFormatter: (value: number) => value.toFixed(0),
        },
        {
          title: 'Same 7 days last month',
          type: 'line' as const,
          data: generateUnitsData(dates),
          valueFormatter: (value: number) => value.toFixed(0),
        },
        {
          title: 'Same 7 days last year',
          type: 'line' as const,
          data: generateUnitsData(dates),
          valueFormatter: (value: number) => value.toFixed(0),
        },
      );
    }

    return series;
  }, [dates, compareDates]);

  return (
    <Container
      header={
        <Header
          variant="h2"
          description="Updated: Aug 23, 2024"
          actions={
            <SpaceBetween direction="horizontal" size="xs">
              <Link variant="info">Manage performance</Link>
            </SpaceBetween>
          }
        >
          Sales
        </Header>
      }
    >
      <SpaceBetween size="l">
        <div className="sales-header">
          <Select
            selectedOption={selectedPeriod}
            onChange={({ detail }) => setSelectedPeriod(detail.selectedOption)}
            options={[
              { label: 'Last 7 days', value: '7' },
              { label: 'Last 30 days', value: '30' },
              { label: 'Last 90 days', value: '90' },
            ]}
          />
          <Checkbox checked={compareDates} onChange={({ detail }) => setCompareDates(detail.checked)}>
            Compare dates
          </Checkbox>
        </div>

        <ColumnLayout columns={4} variant="text-grid">
          <div>
            <Box variant="awsui-key-label">Ordered product sales</Box>
            <Box variant="h1" fontSize="display-l" fontWeight="bold">
              $233,114,299.98
            </Box>
          </div>
          <div>
            <Box variant="awsui-key-label">Average units / Order item</Box>
            <Box variant="h1" fontSize="display-l" fontWeight="bold">
              1,182
            </Box>
          </div>
          <div>
            <Box variant="awsui-key-label">Average sales / Order item</Box>
            <Box variant="h1" fontSize="display-l" fontWeight="bold">
              $36.29
            </Box>
          </div>
          <div>
            <Box variant="awsui-key-label">Featured offer percentage</Box>
            <Box variant="h1" fontSize="display-l" fontWeight="bold" color="text-status-success">
              98%{' '}
              <Box variant="span" fontSize="body-s" color="text-body-secondary">
                (2 days ago)
              </Box>
            </Box>
          </div>
        </ColumnLayout>

        <div className="chart-container">
          <ColumnLayout columns={2}>
            <div>
              <Box variant="h3" padding={{ bottom: 's' }}>
                Product sales
              </Box>
              <LineChart
                series={salesSeries}
                xScaleType="time"
                yTitle="Product sales"
                height={280}
                hideFilter={!compareDates}
                xTickFormatter={date => {
                  if (date instanceof Date) {
                    return `Jan ${date.getDate()}`;
                  }
                  return String(date);
                }}
                ariaLabel="Product sales chart"
                i18nStrings={{
                  filterLabel: 'Filter displayed data',
                  filterPlaceholder: 'Filter data',
                  filterSelectedAriaLabel: 'selected',
                  legendAriaLabel: 'Legend',
                  chartAriaRoleDescription: 'line chart',
                  xAxisAriaRoleDescription: 'x axis',
                  yAxisAriaRoleDescription: 'y axis',
                }}
              />
            </div>
            <div>
              <Box variant="h3" padding={{ bottom: 's' }}>
                Units ordered
              </Box>
              <LineChart
                series={unitsSeries}
                xScaleType="time"
                yTitle="Units ordered"
                height={280}
                hideFilter={!compareDates}
                xTickFormatter={date => {
                  if (date instanceof Date) {
                    return `Jan ${date.getDate()}`;
                  }
                  return String(date);
                }}
                ariaLabel="Units ordered chart"
                i18nStrings={{
                  filterLabel: 'Filter displayed data',
                  filterPlaceholder: 'Filter data',
                  filterSelectedAriaLabel: 'selected',
                  legendAriaLabel: 'Legend',
                  chartAriaRoleDescription: 'line chart',
                  xAxisAriaRoleDescription: 'x axis',
                  yAxisAriaRoleDescription: 'y axis',
                }}
              />
            </div>
          </ColumnLayout>
        </div>
      </SpaceBetween>
    </Container>
  );
}

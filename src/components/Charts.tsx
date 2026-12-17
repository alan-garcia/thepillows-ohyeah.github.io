import { Box } from '@mui/system';
import { BarChart } from '@mui/x-charts';

import { yeahsPerDecade, yeahsPerLabel, yeahsPerYear } from '../data/initData';

interface BarChartProps {
  height: number;
  colorBar: string;
}

const LEGEND_STYLE = {
  '& .MuiChartsLegend-label': {
    fontSize: 18,
  },
} as const;

const COMPACT_LEGEND_STYLE = {
  '& .MuiChartsLegend-label': {
    fontSize: 16,
  },
} as const;

export function YeahsPerYearBarChart({ height, colorBar }: BarChartProps) {
  return (
    <Box sx={{ width: '100%' }}>
      <BarChart
        series={[
          {
            label: 'Number of yeahs',
            barLabel: 'value',
            barLabelPlacement: 'outside',
            data: yeahsPerYear.map((item) => item.yeahs),
          },
        ]}
        xAxis={[
          {
            scaleType: 'linear',
            label: 'Number of yeahs',
            min: 0,
            max: 120,
            height: 72,
            tickNumber: 6,
            valueFormatter: (value: number) => value.toLocaleString('en-US'),
            tickLabelStyle: { fontSize: 14 },
            labelStyle: { fontSize: 13 },
          },
        ]}
        yAxis={[
          {
            scaleType: 'band',
            label: 'Year',
            data: yeahsPerYear.map((item) => item.year),
            tickLabelStyle: { fontSize: 12 },
            labelStyle: { fontSize: 18 },
          },
        ]}
        sx={LEGEND_STYLE}
        slotProps={{
          barLabel: {
            style: { fontSize: 14, fontWeight: 700 },
          },
        }}
        colors={[colorBar]}
        layout="horizontal"
        margin={{ left: 64, right: 56, top: 24, bottom: 80 }}
        grid={{ horizontal: true }}
        height={height}
      />
    </Box>
  );
}

export function YeahsPerDecadeBarChart({ height, colorBar }: BarChartProps) {
  return (
    <Box sx={{ width: '100%' }}>
      <BarChart
        series={[
          {
            label: 'Number of yeahs',
            barLabel: 'value',
            barLabelPlacement: 'center',
            data: yeahsPerDecade.map((item) => item.yeahs),
          },
        ]}
        xAxis={[
          {
            scaleType: 'band',
            data: yeahsPerDecade.map((item) => item.decade),
            tickLabelStyle: { fontSize: 13 },
          },
        ]}
        yAxis={[
          { 
            scaleType: 'linear',
            label: 'Yeahs',
            tickLabelStyle: { fontSize: 16 },
            labelStyle: { fontSize: 18 },
          }
        ]}
        sx={LEGEND_STYLE}
        slotProps={{
          barLabel: {
            style: { fontSize: 16, fontWeight: 700 },
          },
        }}
        grid={{ vertical: true }}
        colors={[colorBar]}
        height={height}
      />
    </Box>
  );
}

export function YeahsPerLabelCompanyBarChart({ height }: { height: number }) {
  return (
    <Box sx={{ width: '100%' }}>
      <BarChart
        series={yeahsPerLabel.labels.map((item) => ({
          label: item.label,
          data: [item.yeahs],
          color: item.color,
          barLabel: 'value',
          barLabelPlacement: 'outside',
        }))}
        xAxis={[
          {
            scaleType: 'band',
            data: ['Company Labels'],
            tickLabelStyle: { fontSize: 13 },
          },
        ]}
        yAxis={[
          { 
            scaleType: 'linear',
            label: 'Yeahs',
            tickLabelStyle: { fontSize: 16 },
            labelStyle: { fontSize: 18 },
          }
        ]}
        sx={COMPACT_LEGEND_STYLE}
        slotProps={{
          barLabel: {
            style: { fontSize: 14, fontWeight: 700 },
          },
        }}
        margin={{ top: 30 }}
        height={height}
      />
    </Box>
  );
}

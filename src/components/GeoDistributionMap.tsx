import React, { useMemo, useEffect, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';
import { BuildingCase } from '../types';

interface GeoDistributionMapProps {
  data: BuildingCase[];
  onRegionClick: (regionName: string) => void;
  selectedRegion: string | null;
}

const GeoDistributionMap: React.FC<GeoDistributionMapProps> = ({ data, onRegionClick, selectedRegion }) => {
  const [mapLoaded, setMapLoaded] = useState(false);
  const buildings = data;

  // Fetch and register map data
  useEffect(() => {
    const fetchMapData = async () => {
      try {
        const response = await fetch('https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json');
        const data = await response.json();
        echarts.registerMap('china', data);
        setMapLoaded(true);
      } catch (error) {
        console.error('Failed to load China map data:', error);
      }
    };
    fetchMapData();
  }, []);

  // Geographic coordinates for specific regions
  const geoCoordMap: Record<string, number[]> = {
    '山西五台': [113.59, 39.02],
    '山西朔州': [112.43, 39.33],
    '山西太原': [112.55, 37.87],
    '山西平遥': [112.18, 37.19],
    '天津蓟州': [117.41, 40.05],
    '河北正定': [114.57, 38.15],
    '福建福州': [119.30, 26.08],
    '浙江宁波': [121.55, 29.87],
    '江苏苏州': [120.58, 31.30],
    '北京': [116.40, 39.90],
    '福建': [118.00, 26.00],
    '广东开平': [112.70, 22.37]
  };

  const colors: Record<string, string> = {
    '宗教': '#6B8E23',
    '皇宫': '#A0522D',
    '官府': '#D2B48C',
    '民居': '#CD853F',
    '桥梁': '#8B4513',
    '防御': '#708090'
  };

  const option = useMemo(() => {
    if (!mapLoaded) return {};

    // 1. Process marker data
    const scatterData = buildings.map(b => {
      const coords = geoCoordMap[b.region] || [116, 39];
      return {
        name: b.name_zh,
        value: [...coords, 1, b.type, b.region],
        itemStyle: { color: colors[b.type] || '#ccc' }
      };
    });

    // 2. Process aggregation data by province (Mapping short names to GeoJSON names if necessary)
    const provinceStats: Record<string, { count: number; types: Set<string> }> = {};
    buildings.forEach(b => {
      // Extract province name (first 2 chars is usually enough for mapping in most China GeoJSONs)
      let province = b.region.substring(0, 2);
      // Special cases for mapping to GeoJSON names
      if (province === '北京') province = '北京市';
      if (province === '天津') province = '天津市';
      if (province === '山西') province = '山西省';
      if (province === '河北') province = '河北省';
      if (province === '福建') province = '福建省';
      if (province === '浙江') province = '浙江省';
      if (province === '江苏') province = '江苏省';
      if (province === '广东') province = '广东省';

      if (!provinceStats[province]) {
        provinceStats[province] = { count: 0, types: new Set() };
      }
      provinceStats[province].count += 1;
      provinceStats[province].types.add(b.type);
    });

    const mapData = Object.entries(provinceStats).map(([name, stat]) => ({
      name,
      value: stat.count,
      types: Array.from(stat.types).join(', '),
      itemStyle: {
        areaColor: name === selectedRegion ? '#fed7aa' : undefined,
        borderColor: name === selectedRegion ? '#f97316' : undefined,
        borderWidth: name === selectedRegion ? 2 : undefined
      }
    }));

    return {
      title: {
        text: '地理空间分布图 Geographic Distribution',
        left: 'center',
        top: 20,
        textStyle: { color: '#111827', fontWeight: 'bold', fontSize: 20, fontFamily: 'serif' }
      },
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        borderColor: '#eee',
        borderWidth: 1,
        textStyle: { color: '#333' },
        formatter: (params: any) => {
          if (params.seriesType === 'effectScatter') {
            const [lng, lat, val, type, region] = params.data.value;
            return `
              <div style="padding: 8px;">
                <p style="margin: 0; font-weight: bold; font-size: 14px; color: #9A3412;">${params.name}</p>
                <p style="margin: 4px 0 0 0; font-size: 12px;">类型: ${type}</p>
                <p style="margin: 2px 0 0 0; font-size: 12px;">地区: ${region}</p>
              </div>
            `;
          } else {
            const data = mapData.find(d => d.name === params.name);
            if (data) {
              return `
                <div style="padding: 8px;">
                  <p style="margin: 0; font-weight: bold; font-size: 14px;">${params.name}</p>
                  <p style="margin: 4px 0 0 0; font-size: 12px;">案例数量: ${data.value}</p>
                  <p style="margin: 2px 0 0 0; font-size: 12px;">主要类型: ${data.types}</p>
                </div>
              `;
            }
            return `<div style="padding: 8px;">${params.name}: 暂无案例</div>`;
          }
        }
      },
      geo: {
        map: 'china',
        roam: true,
        label: {
          show: false,
          color: '#999',
          fontSize: 10
        },
        emphasis: {
          label: { show: true, color: '#9A3412' },
          itemStyle: { areaColor: '#fff7ed' }
        },
        itemStyle: {
          areaColor: '#f8fafc',
          borderColor: '#e2e8f0',
          borderWidth: 1
        }
      },
      series: [
        {
          name: '省份数据',
          type: 'map',
          geoIndex: 0,
          data: mapData
        },
        {
          name: '案例分布',
          type: 'effectScatter',
          coordinateSystem: 'geo',
          data: scatterData,
          symbolSize: (val: any) => 10 + val[2] * 2,
          showEffectOn: 'render',
          rippleEffect: { brushType: 'stroke', scale: 3, period: 4 },
          label: {
            show: false,
            position: 'right',
            formatter: '{b}',
            color: '#333',
            fontWeight: 'bold'
          },
          emphasis: {
            scale: true,
            label: { show: true, fontSize: 12 }
          },
          zlevel: 1
        }
      ]
    };
  }, [buildings, mapLoaded, selectedRegion]);

  if (!mapLoaded) {
    return (
      <div className="w-full h-full bg-white rounded-3xl flex items-center justify-center text-gray-400 font-bold animate-pulse">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-arch-primary border-t-transparent rounded-full animate-spin" />
          <p>正在加载地理数据 Loading Map Data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-white rounded-3xl overflow-hidden shadow-premium">
      <ReactECharts 
        option={option} 
        style={{ height: '100%', width: '100%' }}
        notMerge={true}
        lazyUpdate={true}
        onEvents={{
          click: (params: any) => {
            if (params.componentType === 'series' && params.seriesType === 'map') {
              onRegionClick(params.name);
            }
          }
        }}
      />
    </div>
  );
};

export default GeoDistributionMap;

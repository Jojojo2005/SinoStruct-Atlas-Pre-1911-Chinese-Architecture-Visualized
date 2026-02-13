import React, { useEffect, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';
import { PROVINCE_ADCODES, PROVINCIAL_CAPITALS, calculateDistance } from '../utils/mapUtils';

interface ProvinceMapProps {
  provinceName: string;
  targetLat: number;
  targetLng: number;
  targetName: string;
}

const ProvinceMap: React.FC<ProvinceMapProps> = ({ provinceName, targetLat, targetLng, targetName }) => {
  const [geoJson, setGeoJson] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const adcode = PROVINCE_ADCODES[provinceName];
  const capital = PROVINCIAL_CAPITALS[adcode];

  useEffect(() => {
    if (!adcode) {
      setLoading(false);
      return;
    }

    const fetchGeoJson = async () => {
      try {
        const response = await fetch(`https://geo.datav.aliyun.com/areas_v3/bound/${adcode}_full.json`);
        const data = await response.json();
        echarts.registerMap(provinceName, data);
        setGeoJson(data);
      } catch (error) {
        console.error('Failed to fetch province map:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchGeoJson();
  }, [adcode, provinceName]);

  if (!adcode || !capital) {
    return <div className="text-white/50 text-sm flex items-center justify-center h-full">Location data unavailable</div>;
  }

  const distance = calculateDistance(capital.lat, capital.lng, targetLat, targetLng);

  const option = {
    backgroundColor: 'transparent',
    geo: {
      map: provinceName,
      roam: false,
      label: { show: false },
      itemStyle: {
        areaColor: 'rgba(255, 255, 255, 0.05)',
        borderColor: 'rgba(255, 255, 255, 0.2)',
        borderWidth: 1
      },
      emphasis: {
        itemStyle: {
          areaColor: 'rgba(255, 255, 255, 0.1)'
        },
        label: { show: false }
      }
    },
    series: [
      // Line connecting Capital and Target
      {
        type: 'lines',
        coordinateSystem: 'geo',
        zlevel: 2,
        effect: {
          show: true,
          period: 4,
          trailLength: 0.1,
          symbol: 'arrow',
          symbolSize: 5
        },
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.4)',
          width: 1,
          curveness: 0.2,
          type: 'dashed'
        },
        data: [
          {
            coords: [
              [capital.lng, capital.lat],
              [targetLng, targetLat]
            ]
          }
        ]
      },
      // Capital Point
      {
        type: 'scatter',
        coordinateSystem: 'geo',
        zlevel: 3,
        symbol: 'circle',
        symbolSize: 6,
        itemStyle: {
          color: '#ffffff',
          borderColor: '#000',
          borderWidth: 1
        },
        label: {
          show: true,
          position: 'right',
          formatter: capital.name,
          color: 'rgba(255,255,255,0.7)',
          fontSize: 10
        },
        data: [[capital.lng, capital.lat]]
      },
      // Target Point (Animated)
      {
        type: 'effectScatter',
        coordinateSystem: 'geo',
        zlevel: 3,
        rippleEffect: {
          brushType: 'stroke',
          scale: 4
        },
        itemStyle: {
          color: '#d4a373', // Arch accent color
          shadowBlur: 10,
          shadowColor: '#d4a373'
        },
        symbolSize: 10,
        label: {
          show: true,
          position: 'top',
          formatter: targetName,
          color: '#d4a373',
          fontWeight: 'bold',
          fontSize: 12
        },
        data: [[targetLng, targetLat]]
      }
    ],
    graphic: [
      {
        type: 'group',
        left: '10',
        bottom: '10',
        children: [
          {
            type: 'text',
            style: {
              text: `${distance} km`,
              font: 'bold 24px sans-serif',
              fill: '#d4a373'
            }
          },
          {
            type: 'text',
            top: 28,
            style: {
              text: `Distance from ${capital.name}`,
              font: '10px sans-serif',
              fill: 'rgba(255, 255, 255, 0.5)'
            }
          }
        ]
      }
    ]
  };

  return (
    <div className="w-full h-full min-h-[300px] relative rounded-2xl overflow-hidden bg-slate-900/50 border border-white/5">
      {loading ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-arch-accent border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <ReactECharts 
          option={option} 
          style={{ height: '100%', width: '100%' }}
          opts={{ renderer: 'svg' }}
        />
      )}
      
      {/* Overlay Title */}
      <div className="absolute top-4 left-4 pointer-events-none">
        <div className="text-xs font-bold text-arch-accent tracking-widest uppercase mb-1">Location</div>
        <div className="text-lg font-bold text-white">{provinceName}</div>
      </div>
    </div>
  );
};

export default ProvinceMap;

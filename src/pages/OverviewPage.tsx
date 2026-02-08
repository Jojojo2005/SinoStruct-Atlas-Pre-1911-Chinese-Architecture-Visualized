import React, { useMemo, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import casesData from '../data/cases.json';
import { BuildingCase } from '../types';
import GeoDistributionMap from '../components/GeoDistributionMap';
import SankeyFlowChart from '../components/SankeyFlowChart';

const OverviewPage: React.FC = () => {
  const allBuildings = casesData as BuildingCase[];
  const [selectedProvince, setSelectedProvince] = useState<string | null>(null);

  const filteredBuildings = useMemo(() => {
    if (!selectedProvince) return allBuildings;
    // Simple matching: checks if the region string contains the first 2 chars of the selected province
    // e.g. "山西五台" contains "山西" from "山西省"
    const keyword = selectedProvince.substring(0, 2);
    return allBuildings.filter(b => b.region.includes(keyword));
  }, [allBuildings, selectedProvince]);

  // Data for Timeline Chart
  const timelineOption = useMemo(() => {
    const data = filteredBuildings.map(b => ({
      name: b.name_zh,
      value: [b.year_start, 1, b.type],
      label: b.name_zh
    }));

    return {
      title: { text: '建筑年代分布 Timeline Distribution', left: 'center' },
      tooltip: {
        trigger: 'item',
        formatter: (params: any) => `${params.data.name}<br/>年代: ${params.data.value[0]}<br/>类型: ${params.data.value[2]}`
      },
      grid: { bottom: '15%' },
      xAxis: { 
        type: 'value', 
        name: '年份 Year',
        min: 500,
        max: 1920,
        splitLine: { show: true }
      },
      yAxis: { show: false },
      series: [{
        type: 'scatter',
        symbolSize: 20,
        data: data,
        itemStyle: {
          color: (params: any) => {
            const colors: any = { 
              '民居': '#CD853F', 
              '桥梁': '#8B4513', 
              '官府': '#D2B48C', 
              '皇宫': '#A0522D',
              '宗教': '#6B8E23',
              '防御': '#708090'
            };
            return colors[params.data.value[2]] || '#ccc';
          }
        },
        label: {
          show: true,
          position: 'top',
          formatter: '{b}',
          fontSize: 10
        }
      }]
    };
  }, [filteredBuildings]);

  // Data for Matrix Chart (Structure Tag x Building Type)
  const matrixOption = useMemo(() => {
    const types = ['民居', '桥梁', '官府', '皇宫', '宗教', '防御'];
    const tags = Array.from(new Set(filteredBuildings.flatMap(b => b.structure_tags))).slice(0, 10);
    
    const matrixData: any[] = [];
    types.forEach((type, tIdx) => {
      tags.forEach((tag, tagIdx) => {
        const count = filteredBuildings.filter(b => b.type === type && b.structure_tags.includes(tag)).length;
        matrixData.push([tIdx, tagIdx, count]);
      });
    });

    return {
      title: { text: '结构要素关系矩阵 Structural Elements Matrix', left: 'center' },
      tooltip: { position: 'top' },
      grid: { height: '70%', top: '15%' },
      xAxis: { type: 'category', data: types, splitArea: { show: true } },
      yAxis: { type: 'category', data: tags, splitArea: { show: true } },
      visualMap: {
        min: 0,
        max: 5,
        calculable: true,
        orient: 'horizontal',
        left: 'center',
        bottom: '0%',
        inRange: { color: ['#fff', '#D2B48C', '#8B4513'] }
      },
      series: [{
        name: '出现频率 Frequency',
        type: 'heatmap',
        data: matrixData,
        label: { show: true },
        emphasis: {
          itemStyle: { shadowBlur: 10, shadowColor: 'rgba(0, 0, 0, 0.5)' }
        }
      }]
    };
  }, [filteredBuildings]);

  const handleRegionClick = (regionName: string) => {
    if (selectedProvince === regionName) {
      setSelectedProvince(null);
    } else {
      setSelectedProvince(regionName);
    }
  };

  return (
    <div className="space-y-12 animate-fade-in">
      <header className="space-y-4">
        <h1 className="text-3xl font-bold text-gray-900">可视化总览 Overview & Analytics</h1>
        <p className="text-gray-500">
          通过数据可视化探索中国古代建筑的宏观规律。 Explore macro patterns of ancient Chinese architecture through data.
        </p>
        
        <div className={`p-4 rounded-xl border transition-all ${selectedProvince ? 'bg-orange-50 border-orange-200' : 'bg-gray-50 border-gray-100'}`}>
           <div className="flex items-center justify-between">
              <div>
                 <span className="font-bold text-gray-700">当前视图 Current View: </span>
                 <span className="ml-2 text-lg text-arch-primary font-bold">
                    {selectedProvince ? `${selectedProvince} (${filteredBuildings.length} 案例 Cases)` : `全国视图 All Regions (${allBuildings.length} 案例 Cases)`}
                 </span>
              </div>
              {selectedProvince && (
                 <button 
                   onClick={() => setSelectedProvince(null)}
                   className="px-4 py-2 bg-white text-gray-600 rounded-lg shadow-sm border border-gray-200 hover:bg-gray-50 hover:text-arch-primary transition-colors text-sm font-bold"
                 >
                    重置视图 Reset Filter
                 </button>
              )}
           </div>
           {selectedProvince && (
              <p className="mt-2 text-sm text-gray-600">
                 已筛选显示该地区的建筑分布、年代跨度及结构流向。 Showing filtered data for {selectedProvince}.
              </p>
           )}
        </div>
      </header>

      <div className="grid gap-12">
        {/* Timeline Chart */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 h-[400px]">
          <ReactECharts option={timelineOption} style={{ height: '100%' }} />
        </div>

        {/* Geo Distribution Map */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 h-[600px]">
          <GeoDistributionMap 
            data={allBuildings} 
            selectedRegion={selectedProvince} 
            onRegionClick={handleRegionClick} 
          />
        </div>

        {/* Matrix Chart */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 h-[600px]">
          <ReactECharts option={matrixOption} style={{ height: '100%' }} />
        </div>

        {/* Sankey Flow Chart */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 h-[600px]">
          <SankeyFlowChart data={filteredBuildings} />
        </div>
      </div>

      <section className="bg-arch-primary bg-opacity-5 p-8 rounded-2xl border border-arch-primary border-opacity-10">
        <h2 className="text-xl font-bold text-arch-primary mb-4">数据洞察 Insights</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-sm text-gray-700 leading-relaxed">
          <div className="space-y-2">
            <p className="font-bold">时间分布 Time Distribution:</p>
            <p>15个案例覆盖了从隋代 (595年) 到清末 (1911年) 的广阔时空。其中明清时期的民居与宫殿保存最为完整，而早期建筑则以石质桥梁为主。</p>
          </div>
          <div className="space-y-2">
            <p className="font-bold">地理空间分布 Spatial Distribution:</p>
            <p>地图显示案例主要集中在华北（山西、北京）和东南沿海（福建、广东、江苏、浙江）。山西作为“中国古代建筑艺术博物馆”，贡献了最多的早期宗教建筑，而东南地区则保留了独特的地域性民居系统。</p>
          </div>
          <div className="space-y-2">
            <p className="font-bold">结构关联 Structural Correlation:</p>
            <p>矩阵图清晰展示了“斗拱”在皇宫与官府建筑中的高频出现，而“院落”则是民居与官府共有的核心空间特征。桥梁则展现了独特的“券拱”结构体系。</p>
          </div>
          <div className="space-y-2">
            <p className="font-bold">逻辑流向 Flow Logic:</p>
            <p>桑基图揭示了建筑类型与材质选择的必然联系。如“桥梁-石材-拱券”的工程闭环，以及“皇宫/宗教-木材-斗拱/抬梁”的体系传承，体现了中国古代建筑高度标准化的结构模数思想。</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OverviewPage;
